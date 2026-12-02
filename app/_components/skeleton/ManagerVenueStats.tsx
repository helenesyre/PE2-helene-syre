export default function ManagerVenueStatsSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10 lg:mb-12">
      <div className="flex flex-col gap-6 p-6 bg-cloud-white-50 rounded-2xl animate-pulse">
        <div className="h-6 w-1/2 bg-cloud-white-600 rounded-md"></div>
        <div className="h-6 w-1/2 bg-cloud-white-600 rounded-md"></div>
      </div>
      <div className="flex flex-col gap-6 p-6 bg-cloud-white-50 rounded-2xl animate-pulse">
        <div className="h-6 w-1/2 bg-cloud-white-600 rounded-md"></div>
        <div className="h-6 w-1/2 bg-cloud-white-600 rounded-md"></div>
      </div>
      <div className="flex flex-col gap-6 p-6 bg-cloud-white-50 rounded-2xl animate-pulse">
        <div className="h-6 w-1/2 bg-cloud-white-600 rounded-md"></div>
        <div className="h-6 w-1/2 bg-cloud-white-600 rounded-md"></div>
      </div>
    </div>
  );
}
