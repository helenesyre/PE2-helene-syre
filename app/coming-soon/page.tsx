import Image from "next/image";
import Button from "../_components/ui/Button";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Holidaze | Coming Soon",
  description:
    "This feature or page is coming soon. Stay tuned for updates and explore other sections of Holidaze in the meantime.",
};

export default function ComingSoon() {
  return (
    <section className="flex flex-col lg:flex-row gap-6 lg:gap-10 justify-between mt-6 md:mt-10 xl:mt-12 mb-24 px-6 md:px-10 lg:px-16 xl:px-40">
      {/* Header section */}
      <div className="flex flex-col lg:flex-row justify-between gap-6 mb-10">
        <div className="flex flex-col gap-2">
          <span className="label-text text-ocean-700">Just wait</span>
          <h1>Coming soon</h1>
          <p className="lead-text text-deep-forest-400">
            This feature or page is coming soon. Stay tuned for updates.
          </p>
          <div className="flex flex-col gap-4 mt-6">
            <p>
              You can navigate back to the home page or explore our venues. You
              can also use the navigation menu to find other sections of our
              site.
            </p>
            <div className="flex gap-3">
              <Button variant="medium" color="primary" width="fit" href="/">
                Home
              </Button>
              <Button
                variant="medium"
                color="borderPrimary"
                width="fit"
                href="/venues"
              >
                Venues
              </Button>
            </div>
          </div>
        </div>
      </div>
      {/* Image section */}
      <Image
        src="/images/coming-soon.png"
        alt="Coming soon"
        width={600}
        height={400}
        className="shrink-0"
      />
    </section>
  );
}
