export default function BookingsListSkeleton() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-6 p-6 bg-cloud-white-50 rounded-2xl animate-pulse">
        <div className="h-6 w-1/3 bg-cloud-white-600 rounded-md"></div>
        <div className="h-3 w-1/3 bg-cloud-white-600 rounded-md"></div>
        {Array.from({ length: 2 }).map((_, key) => (
          <div key={key} className="flex flex-col gap-4">
            <div className="h-6 w-1/2 bg-cloud-white-600 rounded-md"></div>
            <div className="h-6 w-1/2 bg-cloud-white-600 rounded-md"></div>
            {key !== 1 && <hr className="border-cloud-white-600 my-4" />}
          </div>
        ))}
      </div>
    </div>
  );
}
