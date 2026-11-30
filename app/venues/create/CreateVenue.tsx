"use client";
import VenueCard from "@/app/_components/cards/VenueCard";
import CreateVenueForm from "@/app/_components/forms/CreateVenueForm";
import { useEffect, useState } from "react";
import { VenueResponseData } from "@/app/_lib/types";

export default function CreateVenue() {
  const [venuePreviewData, setVenuePreviewData] =
    useState<VenueResponseData | null>({} as VenueResponseData);
  return (
    <div className="flex flex-col-reverse lg:flex-row gap-10">
      <article className="flex-4">
        <CreateVenueForm setVenuePreviewData={setVenuePreviewData} />
      </article>
      {/* Profile preview */}
      <aside className="flex-3 mb-0 lg:mb-8">
        <figure className="sticky top-10 self-start md:mx-30 lg:mx-10 xl:mx-16">
          <VenueCard
            venueData={venuePreviewData as VenueResponseData}
            preview={true}
          />
          <figcaption className="text-center small-text text-deep-forest-400 mt-4">
            Updates as you fill in the form.
          </figcaption>
        </figure>
      </aside>
    </div>
  );
}
