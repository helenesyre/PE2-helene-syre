"use client";

import { User, Building, BookOpen, LogIn } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/app/_lib/stores";

export default function HomeHeaderLinks() {
  const { data: authData } = useAuth();
  return (
    <div className="grid gap-2 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 p-6 w-full md:w-fit border border-cloud-white-500/20 bg-opacity-30 backdrop-blur-xs shadow-xl rounded-2xl">
      <Link
        href="/venues"
        className="flex flex-col w-full md:w-36 items-center gap-2 p-4 text-fern-800 bg-fern-100 border border-fern-800 rounded-2xl"
      >
        <Building
          size={20}
          strokeWidth={1.5}
          className="md:h-6 md:w-6 shrink-0"
        />
        <p className="font-medium text-sm md:text-base">Venues</p>
      </Link>
      <Link
        href="#how-it-works"
        className="flex flex-col w-full md:w-36 items-center gap-2 p-4 text-fern-800 bg-fern-100 border border-fern-800 rounded-2xl"
      >
        <BookOpen
          size={20}
          className="md:h-6 md:w-6 shrink-0"
          strokeWidth={1.5}
        />
        <p className="font-medium text-sm md:text-base">How it works</p>
      </Link>
      {!authData?.accessToken ? (
        <Link
          href="/login"
          className="flex flex-col w-full sm:col-span-2 sm:w-[calc(50%-0.25rem)] sm:justify-self-center md:col-span-1 md:w-36 items-center gap-2 p-4 text-fern-800 bg-fern-100 border border-fern-800 rounded-2xl"
        >
          <LogIn
            size={20}
            strokeWidth={1.5}
            className="md:h-6 md:w-6 shrink-0"
          />
          <p className="font-medium text-sm md:text-base">Login</p>
        </Link>
      ) : (
        <Link
          href="/profile"
          className="flex flex-col w-full sm:col-span-2 sm:w-[calc(50%-0.25rem)] sm:justify-self-center md:col-span-1 md:w-36 items-center gap-2 p-4 text-fern-800 bg-fern-100 border border-fern-800 rounded-2xl"
        >
          <User
            size={20}
            strokeWidth={1.5}
            className="md:h-6 md:w-6 shrink-0"
          />
          <p className="font-medium text-sm md:text-base">Profile</p>
        </Link>
      )}
    </div>
  );
}
