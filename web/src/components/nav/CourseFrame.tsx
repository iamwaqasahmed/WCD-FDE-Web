"use client";

import { cloneElement, isValidElement, useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { SiteMenu } from "@/components/course/SiteMenu";
import type { SiteSection } from "@/content/routes";
import type { ProductNavItem } from "./nav-types";
import { NavPane, NavSheet } from "./NavPane";
import { ProductBar } from "./ProductBar";
import { usePane } from "./use-pane";

export function CourseFrame({
  section,
  productLabel,
  items,
  pane,
  paneLabel = "Contents",
  paneRailLabel,
  tools,
  fill = false,
  footer,
  children,
}: {
  section: SiteSection;
  productLabel?: string;
  items?: ProductNavItem[];
  pane?: ReactNode;
  paneLabel?: string;
  paneRailLabel?: string;
  tools?: ReactNode;
  fill?: boolean;
  footer?: ReactNode;
  children: ReactNode;
}) {
  const nav = usePane();
  const pathname = usePathname();
  const hasBar = Boolean(items?.length);
  const hasPane = Boolean(pane);

  useEffect(() => {
    nav.closeSheet();
  }, [pathname, nav.closeSheet]);

  return (
    <div className={`course-frame bg-paper ${fill ? "flex h-full min-h-dvh flex-col overflow-hidden" : "min-h-screen"}`}>
      <SiteMenu current={section} />
      {hasBar ? (
        <ProductBar
          label={productLabel ?? "Product"}
          items={items ?? []}
          tools={tools}
          onOpenPane={hasPane ? nav.openSheet : undefined}
        />
      ) : null}
      <div className={`flex min-h-0 ${fill ? "flex-1 overflow-hidden" : ""}`}>
        {hasPane ? (
          <NavPane
            label={paneLabel}
            railLabel={paneRailLabel}
            open={nav.open}
            fill={fill}
            onClose={nav.close}
            onExpand={nav.expand}
          >
            {reuse(pane, "dock")}
          </NavPane>
        ) : null}
        <div className={`min-w-0 flex-1 ${fill ? "flex min-h-0 flex-col" : ""}`}>{children}</div>
      </div>
      {footer}
      {hasPane && nav.sheet ? (
        <NavSheet label={paneLabel} onClose={nav.closeSheet}>
          {reuse(pane, "sheet")}
        </NavSheet>
      ) : null}
    </div>
  );
}

function reuse(node: ReactNode, key: string) {
  return isValidElement(node) ? cloneElement(node, { key }) : node;
}
