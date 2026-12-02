export default function PopularPlacesGridSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: 4 }).map((_, key) => (
        <div
          key={key}
          className="flex flex-col gap-6 p-6 bg-cloud-white-50 rounded-2xl animate-pulse"
        >
          <div className="h-40 w-full bg-cloud-white-600 rounded-md"></div>
          <div className="h-6 w-1/2 bg-cloud-white-600 rounded-md"></div>
          <div className="h-6 w-1/2 bg-cloud-white-600 rounded-md"></div>
        </div>
      ))}
    </div>
  );
}
