import Breadcrumb from "@/app/_components/ui/Breadcrumbs";
import EditProfile from "./EditProfile";

export default function EditProfilePage() {
  return (
    <section className="mt-12 mb-24 px-6 md:px-10 lg:px-16 xl:px-40">
      <div className="flex flex-col gap-2 mb-18">
        <Breadcrumb />
        <h1>Edit profile</h1>
        <p className="lead-text text-deep-forest-400">
          Update your picture, banner and bio. Changes will show in the preview.
        </p>
      </div>
      <EditProfile />
    </section>
  );
}
