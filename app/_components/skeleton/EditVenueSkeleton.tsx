export default function EditVenueSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="flex flex-col-reverse lg:flex-row gap-10">
        <article className="flex-4 flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h2>Venue details</h2>
            <p className="text-deep-forest-400">
              Enter the details of your venue.
            </p>
          </div>
          <div className="h-14 w-full bg-cloud-white-600 rounded-2xl mb-4"></div>
          <div className="h-96 w-full bg-cloud-white-600 rounded-2xl mb-4"></div>
          <div className="h-14 w-full bg-cloud-white-600 rounded-2xl mb-4"></div>
        </article>
        {/* Profile preview */}
        <aside className="flex-3 mb-0 lg:mb-8">
          <figure className="sticky top-10 self-start md:mx-30 lg:mx-10 xl:mx-16">
            <div className="h-96 w-full bg-cloud-white-600 rounded-2xl mb-4"></div>
            <figcaption className="text-center small-text text-deep-forest-400 mt-4">
              Updates as you edit the form.
            </figcaption>
          </figure>
        </aside>
      </div>
    </div>
  );
}
