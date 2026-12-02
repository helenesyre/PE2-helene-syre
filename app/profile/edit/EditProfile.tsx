"use client";
import EditProfileForm from "../../_components/forms/EditProfileForm";
import { useState } from "react";
import { useAuth } from "@/app/_lib/stores";
import { useQuery } from "@tanstack/react-query";
import { ProfileResponse, ProfileResponseData } from "@/app/_lib/types";
import { getProfile } from "@/app/_lib/api";
import Image from "next/image";
import Tag from "@/app/_components/ui/Tags";
import EditProfileSkeleton from "@/app/_components/skeleton/EditProfileSkeleton";

export default function EditProfile() {
  const { data } = useAuth();
  const [previewProfileData, setPreviewProfileData] =
    useState<ProfileResponseData | null>(null);

  const {
    isPending,
    isError,
    data: profileData,
    error,
  } = useQuery<ProfileResponse>({
    queryKey: ["profile", data?.name],
    enabled: !!data?.name,
    queryFn: () => getProfile(data?.name || "", data?.accessToken || ""),
  });

  if (isPending) return <EditProfileSkeleton />;
  if (isError) return <p>Error: {error?.message}</p>;

  return (
    <div className="flex flex-col-reverse lg:flex-row gap-10">
      <article className="flex-4">
        <EditProfileForm
          profileData={profileData?.data}
          setPreviewProfileData={setPreviewProfileData}
        />
      </article>
      {/* Profile preview */}
      <aside className="flex-3 mb-0 lg:mb-8">
        <figure className="sticky top-10 self-start">
          <div className="flex flex-col p-6 bg-cloud-white-50 gap-8 rounded-2xl overflow-hidden">
            {/* Banner image */}
            <div className="relative w-full h-40 overflow-hidden transition-all duration-300">
              <Image
                src={
                  previewProfileData?.banner?.url || "/images/users/banner.jpg"
                }
                alt={previewProfileData?.banner?.alt || "Banner image"}
                fill
                loading="eager"
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover rounded-2xl"
              />
            </div>
            {/* User details */}
            <div className="flex flex-col md:flex-row lg:flex-col xl:flex-row gap-6">
              <div className="relative aspect-square w-25 h-24 rounded-full shrink-0 overflow-hidden">
                <Image
                  src={
                    previewProfileData?.avatar?.url ||
                    "/images/users/avatar.jpg"
                  }
                  alt={previewProfileData?.avatar?.alt || "User avatar"}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col gap-4 max-w-xl">
                <div>
                  {previewProfileData?.venueManager === true ? (
                    <Tag variant="large" color="secondary">
                      Manager
                    </Tag>
                  ) : (
                    <Tag variant="large" color="primary">
                      Customer
                    </Tag>
                  )}
                  <h2 className="mt-2 mb-1 break-all">
                    {previewProfileData?.name || "Username"}
                  </h2>
                  <p className="break-all">
                    {previewProfileData?.email || "email@example.com"}
                  </p>
                </div>
                <p className="text-deep-forest-400 break-all">
                  {previewProfileData?.bio || "No bio available."}
                </p>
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
