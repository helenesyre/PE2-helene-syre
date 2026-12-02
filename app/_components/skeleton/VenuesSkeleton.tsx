export default function VenuesSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 md:gap-8 mt-8">
        {/* Search */}
        <div className="w-full md:max-w-2xl flex flex-col gap-4">
          <div className="h-10 w-full bg-cloud-white-600 rounded-4xl"></div>

          {/* Results count mobile */}
          <div className="md:hidden">
            <div className="h-4 w-32 bg-cloud-white-600 rounded-md"></div>
          </div>
        </div>

        {/* Dropdown filter */}
        <div className="mb-12 md:mb-0 w-full md:w-fit">
          <div className="relative w-full md:w-fit">
            <div className="h-10 w-40 bg-cloud-white-600 rounded-md"></div>
          </div>
        </div>
      </div>
      <div className="hidden md:block mb-0 md:mb-12 mt-0 md:mt-8">
        <div className="h-4 w-32 bg-cloud-white-600 rounded-md"></div>
      </div>

      {/* Venues grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array.from({ length: 12 }).map((_, index) => (
          <div key={index} className="h-64 bg-cloud-white-600 rounded-md"></div>
        ))}
      </div>
    </div>
  );
}
