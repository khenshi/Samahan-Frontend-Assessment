import IntegrationCard from "@/components/integrations/IntegrationCard";
import { integrations } from "@/data/integrations";

export default function Home() {
  return (
    <>
      <section className="mx-auto max-w-5xl py-22 text-center">

        <p className="text-sm text-(--foreground-tertiary)">
          Integrations
          <span className="mx-2">/</span>
          Essentials
        </p>

        <h1
          className="
            mx-auto
            mt-6
            px-12
            max-w-3xl
            text-3xl
            font-semibold
            tracking-tight
            text-(--foreground)
            sm:text-4xl
            lg:text-5xl
          "
        >
          Key integrations to enhance your Linear experience
        </h1>

      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {integrations.map((integration) => (
            <IntegrationCard
              key={integration.title}
              {...integration}
            />
          ))}
        </div>

      </section>
    </>
  );
}