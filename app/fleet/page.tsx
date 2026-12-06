import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import FleetGrid from "@/components/FleetGrid";
import { Wrap } from "@/components/ui";

export const metadata: Metadata = {
  title: "Our Fleet: Cars, SUVs, Vans and Coasters for Rent in Lahore",
  description: "Browse every car, SUV, luxury car, van and Toyota Coaster we rent with a driver in Lahore. Highest price first. Call to confirm the rate.",
  alternates: { canonical: "/fleet" },
};
export default function Fleet() {
  return (
    <>
      <PageHead crumbs={[["Our Fleet"]]} title="Our fleet" lead="Cars, SUVs, vans and coasters, all with a driver. Pick a category or scroll through every vehicle, highest price first." msg="Hello, I would like to rent a vehicle." />
      <Wrap className="pb-16"><FleetGrid /></Wrap>
    </>
  );
}
