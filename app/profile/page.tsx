import UpcomingStays from "../_components/grids/UpcomingStays";
import ProfileCard from "../_components/cards/ProfileCard";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Holidaze | Profile",
  description:
    "View and manage your profile, upcoming stays, and personal information on Holidaze. Get all the details of your bookings and account settings in one place.",
};

export default function Profile() {
  return (
    <section className="mt-12 mb-24 px-6 md:px-10 lg:px-16">
      <h1 className="sr-only">Profile</h1>
      <ProfileCard />
      {/* Upcoming stays section */}
      <section className="my-24">
        <div className="mb-10">
          <span className="label-text text-ocean-700">Booked venues</span>
          <h2>Upcoming stays</h2>
        </div>
        <UpcomingStays />
      </section>
    </section>
  );
}
