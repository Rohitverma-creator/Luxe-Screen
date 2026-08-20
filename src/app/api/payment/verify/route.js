import { NextResponse } from "next/server";
import crypto from "crypto";
import { getUserFromRequest } from "../../../../lib/auth";
import prisma from "../../../../lib/prisma";

export async function POST(request) {
  try {
    const user = getUserFromRequest(request);

    if (!user) {
      return NextResponse.json(
        {
          message: "Unauthorized",
        },
        {
          status: 401,
        }
      );
    }

    const body = await request.json();

    const {
      bookingId,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = body;

    if (
      !bookingId ||
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature
    ) {
      return NextResponse.json(
        {
          message: "Payment details are required",
        },
        {
          status: 400,
        }
      );
    }

    const booking = await prisma.booking.findUnique({
      where: {
        id: bookingId,
      },
    });

    if (!booking) {
      return NextResponse.json(
        {
          message: "Booking not found",
        },
        {
          status: 404,
        }
      );
    }

    if (booking.userId !== user.id) {
      return NextResponse.json(
        {
          message: "You cannot verify this booking",
        },
        {
          status: 403,
        }
      );
    }

    const generatedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (generatedSignature !== razorpay_signature) {
      return NextResponse.json(
        {
          message: "Invalid payment signature",
        },
        {
          status: 400,
        }
      );
    }

    const payment = await prisma.payment.create({
      data: {
        bookingId: booking.id,
        razorpayOrderId: razorpay_order_id,
        razorpayPaymentId: razorpay_payment_id,
        amount: booking.totalAmount,
        currency: "INR",
        status: "SUCCESS",
      },
    });

    const updatedBooking = await prisma.booking.update({
      where: {
        id: booking.id,
      },
      data: {
        status: "CONFIRMED",
      },
    });

    return NextResponse.json({
      message: "Payment verified successfully",
      payment,
      booking: updatedBooking,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Something went wrong",
      },
      {
        status: 500,
      }
    );
  }
}