export default function VenueDetailsSkeleton() {
  return (
    <div className="animate-pulse">
      <section className="mt-6 md:mt-10 xl:mt-12 mb-24 px-6 md:px-10 lg:px-16 xl:px-40">
        {/* Image Gallery */}
        <div className="h-64 w-full bg-cloud-white-600 rounded-md"></div>
        <section className="mt-12 flex flex-col gap-20 lg:flex-row">
          <div className="flex-1 h-64 w-full bg-cloud-white-600 rounded-md"></div>
          {/* Booking calendar - placeholder for future implementation */}
          <div className="flex-1 h-64 w-full bg-cloud-white-600 rounded-md"></div>
        </section>
        <section className="flex flex-col gap-8 mt-20">
          <hr className="border border-cloud-white-600" />
          <div className="flex flex-col gap-2">
            <span className="label-text text-ocean-700">Venue information</span>
            <h2>Things you should know</h2>
          </div>
          <div className="h-32 w-full bg-cloud-white-600 rounded-md"></div>
          <hr className="border border-cloud-white-600" />
          <div className="h-6 w-1/2 bg-cloud-white-600 rounded-md"></div>
          <div className="h-6 w-1/2 bg-cloud-white-600 rounded-md"></div>
        </section>
      </section>
    </div>
  );
}
