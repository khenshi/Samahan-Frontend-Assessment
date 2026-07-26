import IntegrationCard from "@/components/IntegrationCard";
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
            max-w-3xl
            text-5xl
            font-semibold
            tracking-tight
            text-(--foreground)
          "
        >
          Key integrations to enhance your Linear experience
        </h1>

      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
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