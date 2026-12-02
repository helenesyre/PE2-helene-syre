export default function UpcomingStaysSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-2 gap-6">
        <div className="h-64 w-full bg-cloud-white-600 rounded-md"></div>
        <div className="h-64 w-full bg-cloud-white-600 rounded-md"></div>
        <div className="h-64 w-full bg-cloud-white-600 rounded-md"></div>
        <div className="h-64 w-full bg-cloud-white-600 rounded-md"></div>
      </div>
    </div>
  );
}
