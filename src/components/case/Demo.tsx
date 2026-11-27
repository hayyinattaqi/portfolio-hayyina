"use client";

import dynamic from "next/dynamic";
import type { DemoName } from "@/data/case-types";

/* Product demos built with Stageshow (components/stageshow/kit, MIT): a faux
   product window on a pixel ground, a cursor walking through one flow, and
   numbered design notes. Rendered in the browser only, since the stage measures
   the page and scales to its column. */

const Loading = ({ ratio }: { ratio: string }) => (
  <div aria-hidden className="w-full rounded-[14px] bg-paper-2" style={{ aspectRatio: ratio }} />
);

const demos: Record<DemoName, React.ComponentType> = {
  "ipal-report": dynamic(() => import("@/components/case/demos/ipal-report/IpalReport").then((m) => m.IpalReport), {
    ssr: false,
    loading: () => <Loading ratio="820 / 560" />,
  }),
  "kaha-approve": dynamic(() => import("@/components/case/demos/kaha-approve/KahaApprove").then((m) => m.KahaApprove), {
    ssr: false,
    loading: () => <Loading ratio="820 / 560" />,
  }),
};

export default function Demo({ name, label }: { name: DemoName; label: string }) {
  const D = demos[name];
  return (
    <div role="img" aria-label={label}>
      <D />
    </div>
  );
}
