import VenueDetails from "@/app/_components/details/VenueDetails";
import { Suspense } from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Holidaze | Venue Details",
  description:
    "View detailed information about a specific venue on Holidaze, including images, descriptions, and amenities.",
};

export default function VenueDetailsPage() {
  return (
    <Suspense fallback={null}>
      <VenueDetails />
    </Suspense>
  );
}
