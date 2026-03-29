import type { ReactNode } from "react";
import type { ServiceIcon as ServiceIconName } from "@/lib/site-types";

type ServiceIconProps = {
  icon: ServiceIconName;
};

function BaseIcon({ children }: { children: ReactNode }) {
  return (
    <span className="brand-gradient inline-flex h-12 w-12 items-center justify-center rounded-xl border border-transparent text-white shadow-card">
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-5 w-5 stroke-current"
        fill="none"
        strokeWidth={1.8}
      >
        {children}
      </svg>
    </span>
  );
}

export function ServiceIcon({ icon }: ServiceIconProps) {
  if (icon === "neural") {
    return (
      <BaseIcon>
        <circle cx="6" cy="12" r="2" />
        <circle cx="12" cy="6" r="2" />
        <circle cx="18" cy="12" r="2" />
        <circle cx="12" cy="18" r="2" />
        <path d="M8 12h8M12 8v8M7.4 10.6 10.6 7.4M13.4 16.6l3.2-3.2M16.6 13.4l-3.2 3.2M10.6 16.6 7.4 13.4" />
      </BaseIcon>
    );
  }

  if (icon === "automation") {
    return (
      <BaseIcon>
        <path d="M4 12h4l2-3 3 6 2-3h5" />
        <path d="m16 7 2-2 2 2" />
        <path d="m18 5v4" />
      </BaseIcon>
    );
  }

  if (icon === "product") {
    return (
      <BaseIcon>
        <rect x="4" y="5" width="16" height="14" rx="2" />
        <path d="M4 10h16M9 5v14" />
      </BaseIcon>
    );
  }

  return (
    <BaseIcon>
      <path d="M12 4v16M4 12h16" />
      <path d="m6 6 12 12M18 6 6 18" />
    </BaseIcon>
  );
}
