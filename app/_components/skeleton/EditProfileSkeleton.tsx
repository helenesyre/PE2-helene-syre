export default function EditProfileSkeleton() {
  return (
    <div className="flex flex-col-reverse lg:flex-row gap-10 animate-pulse">
      <article className="flex-4">
        <div>
          <section className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <h2>Profile picture</h2>
              <p className="text-deep-forest-400">Use a public image URL.</p>
            </div>
            <div className="flex flex-col gap-2">
              {/* URL */}
              <div className="flex flex-col gap-2 mb-4">
                <label htmlFor="avatar-url" className="ml-4">
                  Avatar image URL
                </label>
                <div className="h-12 bg-cloud-white-50 border border-cloud-white-600 rounded-4xl w-full shadow-[inset_0_4px_4px_0_rgba(0,0,0,0.25)]"></div>
              </div>
              {/* Alt */}
              <div className="flex flex-col gap-2 mb-4">
                <label htmlFor="avatar-alt" className="ml-4">
                  Avatar alt text
                </label>
                <div className="h-12 bg-cloud-white-50 border border-cloud-white-600 rounded-4xl w-full shadow-[inset_0_4px_4px_0_rgba(0,0,0,0.25)]"></div>
              </div>
            </div>
          </section>
          {/* Banner picture */}
          <section className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <h2>Banner</h2>
              <p className="text-deep-forest-400">Use a public image URL.</p>
            </div>
            <div className="flex flex-col gap-2">
              {/* URL */}
              <div className="flex flex-col gap-2 mb-4">
                <label htmlFor="banner-url" className="ml-4">
                  Banner URL
                </label>
                <div className="h-12 bg-cloud-white-50 border border-cloud-white-600 rounded-4xl w-full shadow-[inset_0_4px_4px_0_rgba(0,0,0,0.25)]"></div>
              </div>
              {/* Alt */}
              <div className="flex flex-col gap-2 mb-4">
                <label htmlFor="banner-alt" className="ml-4">
                  Banner alt text
                </label>
                <div className="h-12 bg-cloud-white-50 border border-cloud-white-600 rounded-4xl w-full shadow-[inset_0_4px_4px_0_rgba(0,0,0,0.25)]"></div>
              </div>
            </div>
          </section>
          {/* Bio */}
          <section className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <h2>About you</h2>
              <p className="text-deep-forest-400">
                Add a short description about yourself to help others to get to
                know you better.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              {/* Bio input */}
              <div className="flex flex-col gap-2 mb-4">
                <label htmlFor="bio" className="ml-4">
                  Bio
                </label>
                <div className="h-24 bg-cloud-white-50 border border-cloud-white-600 rounded-4xl w-full shadow-[inset_0_4px_4px_0_rgba(0,0,0,0.25)]"></div>
                {/* Word counter */}
                <p className="text-right">0 / 160 characters</p>
              </div>
            </div>
          </section>
          {/* Manager */}
          <section className="flex flex-col gap-4 p-6 bg-cloud-white-50 rounded-lg">
            <h2>Account type</h2>
            <div className="flex flex-row items-start gap-2 p-4 border border-cloud-white-600 rounded-lg">
              <div className="h-6 w-6 bg-cloud-white-50 border border-cloud-white-600 rounded-full"></div>
              <div>
                <label htmlFor="venue-manager" className="cursor-pointer">
                  I want to be a manager
                </label>
                <p className="small-text text-deep-forest-400">
                  Become a venue manager to create and manage your own venues
                  and view your bookings.
                </p>
              </div>
            </div>
          </section>
        </div>
      </article>
      {/* Profile preview */}
      <aside className="flex-3 mb-0 lg:mb-8">
        <figure className="sticky top-10 self-start">
          <div className="flex flex-col p-6 bg-cloud-white-50 gap-8 rounded-2xl overflow-hidden">
            {/* Banner image */}
            <div className="relative w-full h-40 overflow-hidden transition-all duration-300">
              <div className="h-40 w-full bg-cloud-white-600 animate-pulse"></div>
            </div>
            {/* User details */}
            <div className="flex flex-col md:flex-row lg:flex-col xl:flex-row gap-6">
              <div className="relative aspect-square w-25 h-24 rounded-full shrink-0 overflow-hidden">
                <div className="h-24 w-24 bg-cloud-white-600 animate-pulse rounded-full"></div>
              </div>
              <div className="flex flex-col gap-4 max-w-xl">
                <div>
                  <div className="h-6 w-24 bg-cloud-white-600 animate-pulse rounded-full mb-2"></div>
                  <div className="h-4 w-32 bg-cloud-white-600 animate-pulse rounded-full mb-2"></div>
                  <div className="h-4 w-40 bg-cloud-white-600 animate-pulse rounded-full"></div>
                </div>
                <div className="h-4 w-full bg-cloud-white-600 animate-pulse rounded-full"></div>
                <div className="h-4 w-full bg-cloud-white-600 animate-pulse rounded-full"></div>
                <div className="h-4 w-3/4 bg-cloud-white-600 animate-pulse rounded-full"></div>
              </div>
            </div>
          </div>
          <figcaption className="text-center small-text text-deep-forest-400 mt-4">
            Updates as you edit the form.
          </figcaption>
        </figure>
      </aside>
    </div>
  );
}
