import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import WorkGrid from "@/components/work/WorkGrid";
import CtaBand from "@/components/ui/CtaBand";
import PageHeader from "@/components/ui/PageHeader";
import JsonLd from "@/components/seo/JsonLd";
import { SITE, PAGE_COPY } from "@/lib/constants";
import { buildPageMetadata, breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: `Work | ${SITE.name} (${SITE.nameAr})`,
  description: PAGE_COPY.workDescription,
  path: "/work",
});

export default function WorkPage() {
  return (
    <main className="page-main">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
        ])}
      />

      <section className="page-intro">
        <PageHeader
          eyebrow="Portfolio"
          title="Work"
          description="Companies he leads, brands under Inovara, and platforms delivered through Oraixen — ordered from ventures to product delivery."
        />
      </section>

      <WorkGrid />
      <CtaBand />
      <Footer variant="default" />
    </main>
  );
}
