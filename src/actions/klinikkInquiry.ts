'use server';

import { headers } from 'next/headers';
import { prisma } from '@/lib/prisma';
import { SITE_CONFIG } from '@/config/site';

export interface KlinikkInquiryResult {
  success?: boolean;
  error?: string;
}

const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const rateLimitStore = new Map<string, number[]>();

const VALID_TEMPLATES = new Set([
  'tannklinikk',
  'fysio-kiropraktor',
  'privatklinikk',
  'optiker-lokalklinikk',
  'usikker',
]);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitStore.get(key) || []).filter((ts) => now - ts < RATE_WINDOW_MS);

  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    rateLimitStore.set(key, timestamps);
    return true;
  }

  timestamps.push(now);
  rateLimitStore.set(key, timestamps);

  if (rateLimitStore.size > 1000) {
    for (const [k, list] of rateLimitStore.entries()) {
      const valid = list.filter((ts) => now - ts < RATE_WINDOW_MS);
      if (valid.length === 0) rateLimitStore.delete(k);
      else rateLimitStore.set(k, valid);
    }
  }

  return false;
}

async function getClientIp(): Promise<string> {
  const hdrs = await headers();
  const forwarded = hdrs.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return hdrs.get('x-real-ip')?.trim() || 'unknown';
}

export async function submitKlinikkInquiryAction(
  _prevState: KlinikkInquiryResult | null,
  formData: FormData
): Promise<KlinikkInquiryResult> {
  // Honeypot mot automatiserte bots
  const hp = String(formData.get('website_hp') || '').trim();
  if (hp.length > 0) {
    return { success: true };
  }

  const clinicName = String(formData.get('clinicName') || '').trim();
  const contactName = String(formData.get('contactName') || '').trim();
  const email = String(formData.get('email') || '').trim().toLowerCase();
  const phone = String(formData.get('phone') || '').trim();
  const templateRaw = String(formData.get('template') || 'usikker').trim().toLowerCase();
  const existingDomain = String(formData.get('existingDomain') || '').trim();
  const message = String(formData.get('message') || '').trim();

  if (clinicName.length < 2 || clinicName.length > 120) {
    return { error: 'Vennligst oppgi navnet på klinikken eller praksisen.' };
  }
  if (contactName.length < 2 || contactName.length > 120) {
    return { error: 'Vennligst oppgi navn på kontaktperson (minimum 2 tegn).' };
  }
  if (!EMAIL_REGEX.test(email) || email.length > 180) {
    return { error: 'Vennligst oppgi en gyldig e-postadresse.' };
  }
  if (phone.length > 40) {
    return { error: 'Telefonnummeret er for langt.' };
  }
  if (existingDomain.length > 120) {
    return { error: 'Domenenavnet er for langt.' };
  }
  if (message.length > 2000) {
    return { error: 'Meldingen kan maks være 2000 tegn.' };
  }

  const template = VALID_TEMPLATES.has(templateRaw) ? templateRaw : 'usikker';

  const clientIp = await getClientIp();
  if (isRateLimited(`klinikk-ip:${clientIp}`) || isRateLimited(`klinikk-email:${email}`)) {
    return {
      error: 'For mange henvendelser på kort tid. Vennligst vent noen minutter før du prøver igjen.',
    };
  }

  const structuredMessage = [
    `[Klinikknytt – Hjemmeside for klinikk]`,
    `Klinikk: ${clinicName}`,
    `Ønsket mal: ${template}`,
    existingDomain ? `Eksisterende domene: ${existingDomain}` : `Eksisterende domene: Ikke oppgitt`,
    message ? `Kommentar: ${message}` : `Kommentar: (ingen ekstra melding)`,
  ].join('\n');

  try {
    const systemEmail = 'klinikk@klinikknytt.no';
    const customer = await prisma.customer.upsert({
      where: { email: systemEmail },
      update: {},
      create: {
        companyName: 'Klinikknytt – Hjemmesider for klinikker',
        description: 'Systemmottaker for henvendelser fra klinikknytt.no/klinikk',
        tags: ['klinikk', 'hjemmeside', 'klinikknytt'],
        subscriptionTier: 'pro',
        email: systemEmail,
        websiteUrl: `https://${SITE_CONFIG.displayDomain}/klinikk`,
      },
      select: { id: true },
    });

    await prisma.lead.create({
      data: {
        name: `${contactName} (${clinicName})`.slice(0, 120),
        email,
        phone: phone || null,
        message: structuredMessage,
        customerId: customer.id,
        sourceUrl: `https://${SITE_CONFIG.displayDomain}/klinikk`,
      },
    });

    return { success: true };
  } catch (err) {
    console.error('Feil ved lagring av klinikkhenvendelse:', err);
    return {
      error: `Kunne ikke sende skjemaet akkurat nå. Send oss gjerne en e-post direkte på ${SITE_CONFIG.editorialEmail}.`,
    };
  }
}
