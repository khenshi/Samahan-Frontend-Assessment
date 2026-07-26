import { ArrowRight } from "lucide-react";

interface Props {
  title: string;
  description: string;
  icon: React.ElementType;
}

export default function IntegrationCard({
  title,
  description,
  icon: Icon,
}: Props) {
  return (
    <div
      className="
        group
        rounded-2xl
        border border-(--background-quaternary)
        bg-(--background-quaternary)
        transition-all
        duration-100
      "
    >

      <div className="flex h-72 items-center justify-center">
        <Icon
          strokeWidth={1.5}
          className="h-16 w-16 text-white transition-transform"
        />
      </div>

      <div className="border-t border-(--background-quaternary) px-6 py-6">
        <p className="text-sm text-(--foreground-tertiary)">
          {title}
        </p>

        <div className="mt-2 flex items-center justify-between gap-2">
          <h3 className="max-w-60 text-xl font-medium leading-7 text-(-foreground)">
            {description}
          </h3>

          <div
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-full
              border
              border-zinc-800
              text-zinc-500
              transition
              group-hover:border-zinc-700
              group-hover:text-white
            "
          >
            <ArrowRight size={16} />
          </div>
        </div>
      </div>
    </div>
  );
}