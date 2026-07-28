import { ChevronRight } from "lucide-react";
import Link from "next/link";

interface Props {
  title: string;
  description: string;
  icon: React.ElementType;
  href: string;
}

export default function IntegrationCard({
  title,
  description,
  icon: Icon,
  href,
}: Props) {
  return (
      <Link href={href} className=" group rounded-2xl border border-(--background-quaternary) bg-(--background-quaternary) transition-all duration-300 min-h-92 min-w-79.5 max-w-175 hover:bg-(--card-hover)">
        <div className="flex items-center justify-center w-full h-60">
          <Icon
            strokeWidth={1.5}
            className="h-16 w-16 text-white"
          />
        </div>

        <div className="border-t border-(--background-quaternary) p-6">
          <p className="text-sm text-(--foreground-tertiary)">
            {title}
          </p>

          <div className="flex items-center justify-between gap-2">
            <h3 className="max-w-60 text-xl font-medium text-(-foreground) overflow-hidden line-clamp-2">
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
                border-(--background-quaternary)
                text-(--foreground-tertiary)
                transition
                duration-300
                group-hover:bg-(--background-quaternary)
                group-hover:text-(--foreground)
              "
            >
              <ChevronRight size={16} />
            </div>
          </div>
        </div>
      </Link>
  );
}
