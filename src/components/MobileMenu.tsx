"use client";

import Link from "next/link";
import { menuGroups } from "../data/menuGroups";
import { useEffect } from "react";

const navItems = {

}

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({
  isOpen,
  onClose,
}: Props) {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }

        return () => {
            document.body.style.overflow = "auto";
        };
    }, [isOpen]);


  return (
    <div
      className={`
        left-0
        right-0
        top-16
        bottom-0
        pb-10
        z-40
        bg-[color-mix(in_oklab,var(--background)_90%,transparent)]
        backdrop-blur-xl
        border-b border-white/10
        shadow-[0_8px_32px_rgba(0,0,0,0.12)]
        overflow-y-auto
        ${isOpen ? "fixed" : "hidden"}
        `}
    >
        {menuGroups.map((group) => (
          <div key={group.title} className="px-6 pt-10">
            <p className="mb-4 text-sm font-medium text-(--foreground-tertiary)">
              {group.title}
            </p>

            <div className="space-y-2">
                {group.items.map((item) => (
                    <Link
                        key={item.name}
                        href={item.href}
                        className="block text-2xl font-medium text-(--foreground)"
                    >
                        {item.name}
                    </Link>
                ))}
            </div>
          </div>        
        ))}
    </div>
  );
}