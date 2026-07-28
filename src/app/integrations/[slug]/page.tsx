import Link from "next/link";
import { notFound } from "next/navigation";
import { getIntegration, integrations, type DetailSection} from "@/data/integrations";
import FeatureCarousel from "@/components/FeatureCarousel";
import IntegrationInfo from "@/components/integrations/IntegrationInfo";

export async function generateStaticParams() {
  return integrations.filter((integration) => integration.detail).map(({ slug }) => ({ slug }));
}

export default async function IntegrationPage({ params }: PageProps<"/integrations/[slug]">) {
  const { slug } = await params;
  const integration = getIntegration(slug);

  if (!integration?.detail) notFound();

  const { detail } = integration;
  return (
    <div className="mx-auto max-w-5xl">
        <section className="mx-auto px-6 pt-18 pb-8">
            <nav className="flex items-center gap-2 text-sm text-(--foreground-tertiary)">
                <Link className="transition hover:text-(--foreground)" href="/">Integrations</Link>
                /
                <span className="">{integration.title}</span>
            </nav>
            <div className="w-full border-b border-white/10">
                <h1 className="max-w-3xl pt-4 pb-10 text-3xl font-medium text-(--foreground) sm:text-4xl">{integration.description}</h1>
            </div>        
        </section>

        <section className="mx-auto px-5 pb-24 sm:px-6 lg:pb-36">
            <aside className="mb-3 sm:mb-8 md:hidden">
                <IntegrationInfo integration={integration} />
            </aside>

            <div className="grid gap-20 md:grid-cols-[minmax(0,1fr)_240px]">
                <div className="min-w-0 overflow-hidden">
                    <FeatureCarousel features={detail.features} title={integration.title} />

                    <article className="mt-20 max-w-2xl lg:mt-28">
                        <div className="space-y-12 text-[16px] leading-7 text-foreground">
                            {detail.sections.map((section) => (
                                <section key={section.id} id={section.id}>
                                    <h2 className="text-2xl font-[510] tracking-tight">{section.title}</h2>
                                    {section.content.split("|").map((paragraph) => <p className="mt-3" key={paragraph}>{paragraph}</p>)}
                                </section>
                            ))}
                        </div>
                    </article>
                </div>

                <aside className="sticky top-24 hidden h-fit self-start max-w-60 md:block">
                    <IntegrationInfo integration={integration} />
                </aside>
            </div>
        </section>
    </div>
  );
}



