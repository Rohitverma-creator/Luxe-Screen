import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import { getUserFromRequest } from "../../../../lib/auth";
import prisma from "../../../../lib/prisma";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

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

    const { bookingId } = body;

    if (!bookingId) {
      return NextResponse.json(
        {
          message: "Booking ID is required",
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
          message: "You cannot pay for this booking",
        },
        {
          status: 403,
        }
      );
    }

    if (booking.status === "CANCELLED") {
      return NextResponse.json(
        {
          message: "Cancelled booking cannot be paid",
        },
        {
          status: 400,
        }
      );
    }

    const order = await razorpay.orders.create({
      amount: booking.totalAmount * 100,
      currency: "INR",
      receipt: booking.id,
    });

    return NextResponse.json({
      message: "Payment order created successfully",
      key: process.env.RAZORPAY_KEY_ID,
      order,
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