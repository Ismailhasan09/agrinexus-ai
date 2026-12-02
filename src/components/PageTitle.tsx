import type { ReactNode } from "react";
import { T } from "./T";
import { DemoBadge } from "./ui";

export function PageTitle({ bn, en, right, badge = true }: { bn: string; en: string; right?: ReactNode; badge?: boolean }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-leaf-600">
          <T bn={en} en={bn} />
        </div>
        <h1 className="mt-1 font-bn text-3xl font-bold leading-tight tracking-tight text-forest-900 sm:text-4xl">
          <T bn={bn} en={en} />
        </h1>
        {badge && (
          <div className="mt-3">
            <DemoBadge />
          </div>
        )}
      </div>
      {right}
    </div>
  );
}
