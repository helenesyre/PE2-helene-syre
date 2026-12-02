import { createBooking } from "@/app/_lib/api";
import { CreateBookingSchema } from "@/app/_lib/schema";
import { ToastType, useAuth, useToast } from "@/app/_lib/stores";
import {
  ApiResponse,
  CreateBookingResponseData,
  VenueResponseData,
  CreateBookingRequest,
} from "@/app/_lib/types";
import { DateRange, DayPicker } from "@daypicker/react";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import z from "zod";
import { useState } from "react";
import Button from "../ui/Button";
import { Modal } from "../modal/Modal";

export function CreateBookingForm({
  venueData,
}: {
  venueData: VenueResponseData;
}) {
  const { addMessage } = useToast();
  const { data: authData } = useAuth();
  const [selectedRange, setSelectedRange] = useState<DateRange>();
  const [modalState, setModalState] = useState(false);
  const handleModal = () => {
    setModalState(!modalState);
  };
  const queryClient = useQueryClient();

  // Reach hook form
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<z.infer<typeof CreateBookingSchema>>({
    resolver: zodResolver(CreateBookingSchema),
    defaultValues: {
      dateFrom: selectedRange?.from?.toISOString() || "",
      dateTo: selectedRange?.to?.toISOString() || "",
      venueId: venueData?.id || "",
      guests: 1,
    },
    mode: "onChange",
  });

  const mutation = useMutation<
    ApiResponse<CreateBookingResponseData>,
    Error,
    { accessToken: string; data: CreateBookingRequest }
  >({
    mutationFn: createBooking,
    onSuccess: () => {
      addMessage({
        message: "Successfully created booking",
        duration: 10000,
        type: ToastType.SUCCESS,
      });
      queryClient.invalidateQueries({ queryKey: ["venue", venueData?.id] });
      setModalState(false);
      setSelectedRange(undefined);
      reset();
    },
    onError: (error) => {
      addMessage({
        message: error.message,
        duration: 10000,
        type: ToastType.ERROR,
      });
    },
  });

  return (
    <aside className="sticky top-10 self-start col-span-1 flex flex-col gap-6 p-6 w-fit h-fit max-w-min bg-cloud-white-50 rounded-2xl">
      <div className="sr-only">
        <h2>Booking calendar</h2>
        <p>
          Select your desired dates to check availability and make a booking.
        </p>
      </div>
      <form
        className="flex flex-col gap-2 w-fit"
        onSubmit={handleSubmit((data) => {
          if (!authData?.accessToken) return;
          data.dateFrom = selectedRange?.from?.toISOString() || "";
          data.dateTo = selectedRange?.to?.toISOString() || "";
          mutation.mutate({ accessToken: authData.accessToken, data });
        })}
      >
        <Modal
          title="Confirm booking"
          content="Are you sure you want to confirm this booking?"
          actions={
            <>
              <Button
                variant="small"
                color="ghost"
                width="fit"
                onClick={handleModal}
              >
                Cancel
              </Button>
              <Button
                variant="small"
                color="primary"
                width="fit"
                type="submit"
                disabled={isSubmitting}
              >
                Confirm booking
              </Button>
            </>
          }
          modalState={modalState}
          toggleModal={handleModal}
        />
        <DayPicker
          className="booking-calendar"
          mode="range"
          timeZone="UTC"
          // disable dates before today + already booked dates
          disabled={[
            {
              before: new Date(),
            },
            ...(venueData.bookings?.flatMap((booking) => {
              return [
                {
                  from: new Date(booking.dateFrom),
                  to: new Date(booking.dateTo),
                },
              ];
            }) || []),
          ]}
          selected={selectedRange}
          onSelect={setSelectedRange}
        />
        <hr className="border-t border-cloud-white-600" />
        <input type="hidden" {...register("venueId")} value={venueData?.id} />
        <div className="flex justify-between items-center p-1">
          <label htmlFor="guests" className="font-normal">
            Guests
          </label>
          <select id="guests" {...register("guests", { valueAsNumber: true })}>
            {Array.from({ length: venueData?.maxGuests || 1 }, (_, i) => (
              <option key={i + 1} value={i + 1}>
                {i + 1}
              </option>
            ))}
          </select>
        </div>
        <div className="flex justify-between items-center p-1">
          <p>Price per night</p>
          <p className="price-text">${venueData?.price || 0}</p>
        </div>
        <Button
          variant="medium"
          color="primary"
          className="mt-4"
          onClick={handleModal}
          disabled={
            !authData?.accessToken || authData?.email === venueData?.owner.email
          }
        >
          Book
        </Button>
        {!authData?.accessToken && (
          <p className="text-center mt-3">
            You must be logged in to make a booking. Please sign in{" "}
            <a href="/login" className="link-text">
              here
            </a>
            .
          </p>
        )}
      </form>
    </aside>
  );
}
