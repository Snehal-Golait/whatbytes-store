import { Suspense } from "react";
import Listing from "@/components/Listing";

export default function Home() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-6 py-12 text-ink/60">Loading products…</div>}>
      <Listing />
    </Suspense>
  );
}
