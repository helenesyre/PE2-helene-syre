import Venues from "./Venues";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Holidaze | Venues",
  description:
    "Explore and discover amazing venues on Holidaze. Browse through a variety of options and find the perfect place for your stay.",
};

export default function VenuesPage() {
  return (
    <section className="mt-12 mb-24 px-6 md:px-10 lg:px-16">
      <h1>Venues</h1>
      <Venues />
    </section>
  );
}
