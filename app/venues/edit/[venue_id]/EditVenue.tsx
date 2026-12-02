"use client";
import EditVenueSkeleton from "@/app/_components/skeleton/EditVenueSkeleton";
import EditVenueForm from "@/app/_components/forms/EditVenueForm";
import DeleteVenue from "@/app/_components/cards/DeleteVenue";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { SingleVenueResponse, VenueResponseData } from "@/app/_lib/types";
import { getVenueById } from "@/app/_lib/api";
import { useState } from "react";
import VenueCard from "@/app/_components/cards/VenueCard";

export default function EditVenue() {
  const { venue_id: venueId } = useParams<{ venue_id: string }>();
  const [venuePreviewData, setVenuePreviewData] =
    useState<VenueResponseData | null>(null);
  const {
    isPending,
    isError,
    data: venueData,
    error,
  } = useQuery<SingleVenueResponse>({
    queryKey: ["venue", venueId],
    queryFn: () => getVenueById(venueId),
  });

  if (isPending) {
    return <EditVenueSkeleton />;
  }

  if (isError) {
    return <p>{error?.message || "An error occurred"}</p>;
  }

  return (
    <div className="flex flex-col-reverse lg:flex-row gap-10">
      <article className="flex-4 flex flex-col gap-8">
        <EditVenueForm
          venueData={venueData.data}
          setVenuePreviewData={setVenuePreviewData}
        />
        <DeleteVenue venueId={venueId} />
      </article>
      {/* Profile preview */}
      <aside className="flex-3 mb-0 lg:mb-8">
        <figure className="sticky top-10 self-start md:mx-30 lg:mx-10 xl:mx-16">
          <VenueCard
            venueData={venuePreviewData || venueData.data}
            preview={true}
          />
          <figcaption className="text-center small-text text-deep-forest-400 mt-4">
            Updates as you edit the form.
          </figcaption>
        </figure>
      </aside>
    </div>
  );
}
