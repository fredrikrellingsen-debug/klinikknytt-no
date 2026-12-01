import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SITE_CONFIG } from '@/config/site';
import { CLINIC_TEMPLATES, getClinicTemplateBySlug } from '@/data/klinikkMaler';
import FullscreenKlinikkDemoClient from '@/components/klinikk/FullscreenKlinikkDemoClient';

export function generateStaticParams() {
  return CLINIC_TEMPLATES.map((tpl) => ({ slug: tpl.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const demo = getClinicTemplateBySlug(slug);
  if (!demo) {
    return { title: 'Demo ikke funnet' };
  }

  return {
    title: `Demo: ${demo.templateName} – Nettside for klinikker`,
    description: `${demo.summary} Se live-demo av ${demo.templateName} fra ${SITE_CONFIG.siteName}.`,
    alternates: {
      canonical: `https://${SITE_CONFIG.displayDomain}/klinikk/demo/${demo.slug}`,
    },
  };
}

export default async function KlinikkDemoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const demo = getClinicTemplateBySlug(slug);

  if (!demo) {
    notFound();
  }

  return <FullscreenKlinikkDemoClient demo={demo} />;
}
