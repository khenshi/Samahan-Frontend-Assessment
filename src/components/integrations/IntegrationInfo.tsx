import { type Integration } from "../../data/integrations";

export default function IntegrationInfo({ integration }: { integration: Integration }) {
  if (!integration.detail) return null;

  const { detail } = integration;
  const Icon = integration.icon;

  return (
    <div className="text-sm">
      <div className="flex min-h-6 items-center gap-3 border-b border-white/10 pb-8">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-black">
          <Icon className="h-8 w-8" />
        </div>
        <div>
          <p className="font-medium text-(--foreground)">{integration.title}</p>
          <p className="mt-0.5 text-(--foreground-tertiary)">By Linear</p>
        </div>
      </div>

      <dl className="py-2">
        <div className="py-2">
          <dt className="text-(--foreground-secondary)">Website</dt>
          <dd>
            <a
              className="text-(--foreground-tertiary) hover:text-(--foreground)"
              href={detail.website.href}
            >
              {detail.website.label}
            </a>
          </dd>
        </div>

        <div className="hidden py-2 sm:block">
          <dt className="text-(--foreground-secondary)">Categories</dt>
          <dd>
            {detail.categories.map((category, index) => (
              <span key={category} className="text-(--foreground-tertiary)">
                <span className="hover:text-(--foreground)">{category}</span>
                {index < detail.categories.length - 1 && ", "}
              </span>
            ))}
          </dd>
        </div>

        <div className="hidden py-2 sm:block">
          <dt className="text-(--foreground-secondary)">Docs</dt>
          <dd>
            <a
              className="text-(--foreground-tertiary) hover:text-(--foreground)"
              href={detail.docs.href}
            >
              {detail.docs.label}
            </a>
          </dd>
        </div>

        <div className="py-2">
          <dt className="text-(--foreground-secondary)">Contact</dt>
          <dd>
            <a
              className="text-(--foreground-tertiary) hover:text-(--foreground)"
              href={detail.contact.href}
            >
              {detail.contact.label}
            </a>
          </dd>
        </div>
      </dl>
      <button className="mt-5 hidden w-full items-center justify-center gap-2 rounded-2xl bg-(--foreground) py-1.5 font-medium text-black transition hover:bg-(--foreground-secondary) sm:block">
        Add to Linear
      </button>
    </div>
  );
}
