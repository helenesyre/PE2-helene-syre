import Button from "@/app/_components/ui/Button";
import { ProfileResponseData } from "@/app/_lib/types";
import { useForm, useWatch } from "react-hook-form";
import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { EditProfileSchema } from "@/app/_lib/schema";
import z from "zod";
import { useMutation } from "@tanstack/react-query";
import { updateProfile } from "@/app/_lib/api";
import { ToastType, useAuth, useToast } from "@/app/_lib/stores";
import { useRouter } from "next/navigation";
import { countCharacters } from "@/app/_lib/utils";
import { CircleAlert } from "lucide-react";

export default function EditProfileForm({
  profileData,
  setPreviewProfileData,
}: {
  profileData: ProfileResponseData;
  setPreviewProfileData: (data: ProfileResponseData) => void;
}) {
  const { data: authData, setData } = useAuth();
  const { addMessage } = useToast();
  const router = useRouter();
  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof EditProfileSchema>>({
    resolver: zodResolver(EditProfileSchema),
    defaultValues: profileData || {},
    mode: "onTouched",
  });

  const mutation = useMutation({
    mutationFn: updateProfile,
    onSuccess: (response) => {
      if (authData) {
        setData({
          ...authData,
          avatar: response.data.avatar,
          banner: response.data.banner,
          bio: response.data.bio,
          venueManager: response.data.venueManager,
        });
      }
      addMessage({
        message: "Successfully updated profile",
        duration: 10000,
        type: ToastType.SUCCESS,
      });

      router.push("/profile");
    },
    onError: (error) => {
      addMessage({
        message: error.message,
        duration: 10000,
        type: ToastType.ERROR,
      });
    },
  });

  useEffect(() => {
    setPreviewProfileData(profileData);
    watch((value) => setPreviewProfileData(value as ProfileResponseData));
  }, [profileData, setPreviewProfileData, watch]);

  const desc = useWatch({ control, name: "bio" });
  const charCount = countCharacters(desc);
  if (!authData) return null;
  return (
    <form
      className="flex flex-col gap-8 w-full"
      onSubmit={handleSubmit((data) =>
        mutation.mutate({
          data,
          profileName: authData?.name,
          accessToken: authData?.accessToken,
        }),
      )}
    >
      {/* Profile picture */}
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
            <input
              type="url"
              id="avatar-url"
              placeholder="Add a public image URL"
              {...register("avatar.url")}
              className="bg-cloud-white-50 border border-cloud-white-600 rounded-4xl p-4 w-full shadow-[inset_0_4px_4px_0_rgba(0,0,0,0.25)]"
            />
            <div className="flex gap-2 ml-4">
              {errors.avatar?.url && (
                <CircleAlert
                  size={20}
                  strokeWidth={1.5}
                  className="text-red-800 shrink-0"
                />
              )}
              <p className="text-red-800 small-text font-medium">
                {errors.avatar?.url?.message?.toString()}
              </p>
            </div>
          </div>
          {/* Alt */}
          <div className="flex flex-col gap-2 mb-4">
            <label htmlFor="avatar-alt" className="ml-4">
              Avatar alt text
            </label>
            <input
              type="text"
              id="avatar-alt"
              placeholder="A short description of the image"
              {...register("avatar.alt")}
              className="bg-cloud-white-50 border border-cloud-white-600 rounded-4xl p-4 w-full shadow-[inset_0_4px_4px_0_rgba(0,0,0,0.25)]"
            />
            <div className="flex gap-2 ml-4">
              {errors.avatar?.alt && (
                <CircleAlert
                  size={20}
                  strokeWidth={1.5}
                  className="text-red-800 shrink-0"
                />
              )}
              <p className="text-red-800 small-text font-medium">
                {errors.avatar?.alt?.message?.toString()}
              </p>
            </div>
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
            <input
              type="url"
              id="banner-url"
              {...register("banner.url")}
              placeholder="Add a public image URL"
              className="bg-cloud-white-50 border border-cloud-white-600 rounded-4xl p-4 w-full shadow-[inset_0_4px_4px_0_rgba(0,0,0,0.25)]"
            />
            <div className="flex gap-2 ml-4">
              {errors.banner?.url?.message && (
                <CircleAlert
                  size={20}
                  strokeWidth={1.5}
                  className="text-red-800 shrink-0"
                />
              )}
              <p className="text-red-800 small-text font-medium">
                {errors.banner?.url?.message?.toString()}
              </p>
            </div>
          </div>
          {/* Alt */}
          <div className="flex flex-col gap-2 mb-4">
            <label htmlFor="banner-alt" className="ml-4">
              Banner alt text
            </label>
            <input
              type="text"
              id="banner-alt"
              {...register("banner.alt")}
              placeholder="A short description of the image"
              className="bg-cloud-white-50 border border-cloud-white-600 rounded-4xl p-4 w-full shadow-[inset_0_4px_4px_0_rgba(0,0,0,0.25)]"
            />
            <div className="flex gap-2 ml-4">
              {errors.banner?.alt && (
                <CircleAlert
                  size={20}
                  strokeWidth={1.5}
                  className="text-red-800 shrink-0"
                />
              )}
              <p className="text-red-800 small-text font-medium">
                {errors.banner?.alt?.message?.toString()}
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Bio */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <h2>About you</h2>
          <p className="text-deep-forest-400">
            Add a short description about yourself to help others to get to know
            you better.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          {/* Bio input */}
          <div className="flex flex-col gap-2 mb-4">
            <label htmlFor="bio" className="ml-4">
              Bio
            </label>
            <textarea
              id="bio"
              placeholder="Write a short bio about yourself"
              {...register("bio")}
              className="bg-cloud-white-50 border border-cloud-white-600 rounded-4xl p-4 w-full shadow-[inset_0_4px_4px_0_rgba(0,0,0,0.25)]"
              rows={4}
            ></textarea>
            {/* Word counter */}
            <p className="text-right">{charCount} / 160 characters</p>
            <div className="flex gap-2 ml-4">
              {errors.bio?.message && (
                <CircleAlert
                  size={20}
                  strokeWidth={1.5}
                  className="text-red-800 shrink-0"
                />
              )}
              <p className="text-red-800 small-text font-medium">
                {errors.bio?.message?.toString()}
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Manager */}
      <section className="flex flex-col gap-4 p-6 bg-cloud-white-50 rounded-lg">
        <h2>Account type</h2>
        <div className="flex flex-row items-start gap-2 p-4 border border-cloud-white-600 rounded-lg">
          <input
            type="checkbox"
            id="venue-manager"
            {...register("venueManager")}
            className="mt-1.5 cursor-pointer"
          />
          <div>
            <label htmlFor="venue-manager" className="cursor-pointer">
              I want to be a manager
            </label>
            <p className="small-text text-deep-forest-400">
              Become a venue manager to create and manage your own venues and
              view your bookings.
            </p>
          </div>
          <div className="flex gap-2 ml-4">
            {errors.venueManager?.message && (
              <CircleAlert
                size={20}
                strokeWidth={1.5}
                className="text-red-800 shrink-0"
              />
            )}
            <p className="text-red-800 small-text font-medium">
              {errors.venueManager?.message?.toString()}
            </p>
          </div>
        </div>
      </section>
      {/* Form actions */}
      <div className="flex justify-center gap-4">
        <Button variant="medium" color="ghost" href="/profile">
          Cancel
        </Button>
        <Button
          variant="medium"
          color="primary"
          type="submit"
          disabled={isSubmitting}
        >
          Save profile
        </Button>
      </div>
    </form>
  );
}
