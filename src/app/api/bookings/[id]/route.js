import { NextResponse } from "next/server";
import { getUserFromRequest } from "../../../../lib/auth";
import prisma from "../../../../lib/prisma";

export async function PATCH(request, { params }) {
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

    const { id } = await params;

    const booking = await prisma.booking.findUnique({
      where: {
        id,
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
          message: "You cannot cancel this booking",
        },
        {
          status: 403,
        }
      );
    }

    if (booking.status === "CANCELLED") {
      return NextResponse.json(
        {
          message: "Booking is already cancelled",
        },
        {
          status: 400,
        }
      );
    }

    const updatedBooking = await prisma.booking.update({
      where: {
        id,
      },
      data: {
        status: "CANCELLED",
      },
    });

    return NextResponse.json({
      message: "Booking cancelled successfully",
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