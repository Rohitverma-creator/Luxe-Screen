"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";

import DateTimeStep from "../../components/booking/DateTimeStep";
import TheatreStep from "../../components/booking/ThreatreStep";
import ContactStep from "../../components/booking/ContactStep";
import OccasionStep from "../../components/booking/OccasionStep";
import CakeStep from "../../components/booking/CakeStep";
import DecorStep from "../../components/booking/DecorStep";
import GiftsStep from "../../components/booking/GiftsStep";
import PaymentStep from "../../components/booking/PaymentStep";
import ConfirmationStep from "../../components/booking/ConfirmationStep";

const steps = [
  "Date & Time",
  "Theatre",
  "Contact",
  "Occasion",
  "Cake",
  "Decor",
  "Gifts",
  "Payment",
  "Confirmation",
];

function BookingContent() {
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchParams = useSearchParams();
  const theaterId = searchParams.get("theaterId");

  const [bookingData, setBookingData] = useState({
    theaterId: "",
    date: "",
    time: "",
    startTime: "",
    endTime: "",
    theatre: null,
    contact: {
      name: "",
      email: "",
      phone: "",
      request: "",
    },
    occasion: {
      type: "",
      guests: "",
      message: "",
    },
    cake: null,
    decor: null,
    gifts: [],
    payment: {
      method: "",
      paymentId: "",
      orderId: "",
      signature: "",
    },
    bookingId: "",
    totalAmount: 0,
  });

  useEffect(() => {
    if (theaterId) {
      setBookingData((prev) => ({
        ...prev,
        theaterId,
      }));
    }
  }, [theaterId]);

  const calculateTotal = () => {
    const theatrePrice =
      bookingData.theatre?.basePrice || 0;

    const cakePrice =
      bookingData.cake?.price || 0;

    const decorPrice =
      bookingData.decor?.price || 0;

    const giftsPrice = (bookingData.gifts || []).reduce(
      (total, gift) => total + gift.price,
      0
    );

    return (
      theatrePrice +
      cakePrice +
      decorPrice +
      giftsPrice
    );
  };

  const loadRazorpay = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }

      const script = document.createElement("script");

      script.src =
        "https://checkout.razorpay.com/v1/checkout.js";

      script.onload = () => {
        resolve(true);
      };

      script.onerror = () => {
        resolve(false);
      };

      document.body.appendChild(script);
    });
  };

  const verifyPayment = async (
    bookingId,
    paymentResponse
  ) => {
    const response = await fetch(
      "/api/payment/verify",
      {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          bookingId,
          razorpay_order_id:
            paymentResponse.razorpay_order_id,
          razorpay_payment_id:
            paymentResponse.razorpay_payment_id,
          razorpay_signature:
            paymentResponse.razorpay_signature,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.message ||
          "Payment verification failed"
      );
    }

    return data;
  };

  const openRazorpay = async (bookingId) => {
    try {
      const loaded = await loadRazorpay();

      if (!loaded) {
        throw new Error(
          "Razorpay failed to load"
        );
      }

      const response = await fetch(
        "/api/payment/order",
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            bookingId,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Failed to create payment order"
        );
      }

      const options = {
        key: data.key,
        amount: data.order.amount,
        currency: data.order.currency,
        name: "Luxe Screens",
        description:
          "Private Theatre Booking",
        order_id: data.order.id,

        handler: async function (
          paymentResponse
        ) {
          try {
            setLoading(true);
            setError("");

            const verification =
              await verifyPayment(
                bookingId,
                paymentResponse
              );

            setBookingData((prev) => ({
              ...prev,
              bookingId:
                verification.booking.id,
              totalAmount:
                verification.booking.totalAmount,
              payment: {
                ...prev.payment,
                method: "razorpay",
                paymentId:
                  paymentResponse.razorpay_payment_id,
                orderId:
                  paymentResponse.razorpay_order_id,
                signature:
                  paymentResponse.razorpay_signature,
              },
            }));

            setCurrentStep(8);
          } catch (error) {
            setError(
              error.message ||
                "Payment verification failed"
            );
          } finally {
            setLoading(false);
          }
        },

        prefill: {
          name: bookingData.contact.name,
          email: bookingData.contact.email,
          contact: bookingData.contact.phone,
        },

        theme: {
          color: "#000000",
        },

        modal: {
          ondismiss: function () {
            setLoading(false);
          },
        },
      };

      const razorpay =
        new window.Razorpay(options);

      razorpay.open();
    } catch (error) {
      setError(
        error.message ||
          "Payment could not be started"
      );

      setLoading(false);
    }
  };

  const createBooking = async () => {
    try {
      setLoading(true);
      setError("");

      if (!bookingData.theaterId) {
        throw new Error(
          "Please select a theatre"
        );
      }

      if (!bookingData.date) {
        throw new Error(
          "Please select a date"
        );
      }

      if (
        !bookingData.startTime ||
        !bookingData.endTime
      ) {
        throw new Error(
          "Please select a time"
        );
      }

      if (!bookingData.theatre) {
        throw new Error(
          "Please select a theatre"
        );
      }

      if (
        bookingData.payment?.method !==
        "razorpay"
      ) {
        throw new Error(
          "Please select Razorpay"
        );
      }

      const totalAmount =
        calculateTotal();

      const response = await fetch(
        "/api/bookings",
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            theaterId:
              bookingData.theaterId,
            bookingDate:
              bookingData.date,
            startTime:
              bookingData.startTime,
            endTime:
              bookingData.endTime,
            totalAmount,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Failed to create booking"
        );
      }

      setBookingData((prev) => ({
        ...prev,
        bookingId:
          data.booking.id,
        totalAmount:
          data.booking.totalAmount,
      }));

      await openRazorpay(
        data.booking.id
      );
    } catch (error) {
      setError(
        error.message ||
          "Something went wrong"
      );

      setLoading(false);
    }
  };

  const nextStep = async () => {
    if (currentStep === 7) {
      await createBooking();
      return;
    }

    if (
      currentStep <
      steps.length - 1
    ) {
      setCurrentStep(
        (prev) => prev + 1
      );
    }
  };

  const previousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(
        (prev) => prev - 1
      );
    }
  };

  const renderStep = () => {
    if (currentStep === 0) {
      return (
        <DateTimeStep
          bookingData={bookingData}
          setBookingData={
            setBookingData
          }
        />
      );
    }

    if (currentStep === 1) {
      return (
        <TheatreStep
          bookingData={bookingData}
          setBookingData={
            setBookingData
          }
        />
      );
    }

    if (currentStep === 2) {
      return (
        <ContactStep
          bookingData={bookingData}
          setBookingData={
            setBookingData
          }
        />
      );
    }

    if (currentStep === 3) {
      return (
        <OccasionStep
          bookingData={bookingData}
          setBookingData={
            setBookingData
          }
        />
      );
    }

    if (currentStep === 4) {
      return (
        <CakeStep
          bookingData={bookingData}
          setBookingData={
            setBookingData
          }
        />
      );
    }

    if (currentStep === 5) {
      return (
        <DecorStep
          bookingData={bookingData}
          setBookingData={
            setBookingData
          }
        />
      );
    }

    if (currentStep === 6) {
      return (
        <GiftsStep
          bookingData={bookingData}
          setBookingData={
            setBookingData
          }
        />
      );
    }

    if (currentStep === 7) {
      return (
        <PaymentStep
          bookingData={bookingData}
          setBookingData={
            setBookingData
          }
        />
      );
    }

    return (
      <ConfirmationStep
        bookingData={bookingData}
      />
    );
  };

  return (
    <main className="min-h-screen bg-[#080808] px-6 py-28 text-white">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12">
          <p className="text-sm uppercase tracking-[0.25em] text-white/50">
            Booking
          </p>

          <h1 className="mt-3 text-4xl font-semibold">
            Create your experience
          </h1>
        </div>

        <div className="mb-12 overflow-x-auto">
          <div className="flex min-w-max items-center">
            {steps.map(
              (step, index) => (
                <div
                  key={step}
                  className="flex items-center"
                >
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-full text-sm ${
                      index <= currentStep
                        ? "bg-white text-black"
                        : "bg-white/10 text-white/40"
                    }`}
                  >
                    {index + 1}
                  </div>

                  <span
                    className={`ml-2 text-sm ${
                      index === currentStep
                        ? "text-white"
                        : "text-white/40"
                    }`}
                  >
                    {step}
                  </span>

                  {index !==
                    steps.length - 1 && (
                    <div className="mx-4 h-px w-8 bg-white/10" />
                  )}
                </div>
              )
            )}
          </div>
        </div>

        <div className="min-h-[350px] rounded-2xl border border-white/10 bg-white/[0.03] p-7 md:p-10">
          <p className="text-sm text-white/40">
            Step {currentStep + 1} of{" "}
            {steps.length}
          </p>

          <h2 className="mt-3 text-3xl font-semibold">
            {steps[currentStep]}
          </h2>

          <div className="mt-10">
            {renderStep()}
          </div>

          {error && (
            <p className="mt-6 text-sm text-red-400">
              {error}
            </p>
          )}
        </div>

        <div className="mt-6 flex justify-between">
          <button
            onClick={previousStep}
            disabled={
              currentStep === 0 ||
              loading
            }
            className="rounded-full border border-white/10 px-6 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-30"
          >
            Back
          </button>

          <button
            onClick={nextStep}
            disabled={
              currentStep ===
                steps.length - 1 ||
              loading
            }
            className="rounded-full bg-white px-7 py-3 text-sm font-medium text-black disabled:cursor-not-allowed disabled:opacity-30"
          >
            {loading
              ? "Processing..."
              : currentStep ===
                  steps.length - 2
                ? "Pay Now"
                : "Next"}
          </button>
        </div>
      </div>
    </main>
  );
}

export default function Booking() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#080808] px-6 py-28 text-white">
          <div className="mx-auto max-w-5xl">
            Loading booking...
          </div>
        </main>
      }
    >
      <BookingContent />
    </Suspense>
  );
}