import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePage from "@/components/services/ServicePage";
import AiSecurityPage from "@/components/services/AiSecurityPage";
import ApplicationSecurityPage from "@/components/services/ApplicationSecurityPage";
import { PillarPage } from "@/components/services/PillarPage";
import DataSecurityPage from "@/components/services/DataSecurityPage";
import { JsonLd } from "@/components/SeoJsonLd";
import { features, servicePages } from "@/lib/content";
import { cloudSecurity } from "@/lib/cloud-security";
import { governanceRiskCompliance } from "@/lib/governance-risk-compliance";
import { identitySecurity } from "@/lib/identity-security";
import { infrastructureSecurity } from "@/lib/infrastructure-security";
import { managedItSupport } from "@/lib/managed-it-support";
import { strategicConsulting } from "@/lib/strategic-consulting";
import { threatMonitoring } from "@/lib/threat-monitoring";
import { pageMetadata, SITE_NAME, SITE_URL } from "@/lib/seo";

const services = servicePages;

// services with a page of their own; the rest share ServicePage
const OWN_PAGE: Record<string, () => React.ReactNode> = {
  "ai-security": AiSecurityPage,
  "application-security": ApplicationSecurityPage,
  "cloud-security": () => <PillarPage content={cloudSecurity} />,
  "data-security": DataSecurityPage,
  "governance-risk-and-compliance": () => <PillarPage content={governanceRiskCompliance} />,
  "identity-security": () => <PillarPage content={identitySecurity} />,
  "infrastructure-security": () => <PillarPage content={infrastructureSecurity} />,
  "managed-it-digital-workplace-support": () => <PillarPage content={managedItSupport} />,
  "strategic-consulting-project-delivery": () => <PillarPage content={strategicConsulting} />,
  "threat-monitoring-incident-response": () => <PillarPage content={threatMonitoring} />,
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  return pageMetadata({
    title: service ? service.title : "Services",
    description: service ? service.lede : features.body,
    path: service ? `/services/${service.slug}` : "/services",
  });
}

export default async function ServiceRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  const OwnPage = OWN_PAGE[service.slug];
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          description: service.lede,
          url: `${SITE_URL}/services/${service.slug}`,
          provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
        }}
      />
      {OwnPage ? <OwnPage /> : <ServicePage service={service} />}
    </>
  );
}
