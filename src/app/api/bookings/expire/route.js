import { NextResponse } from "next/server";
import prisma from "../../../../lib/prisma";

export async function POST() {
  try {
    const expiredBookings = await prisma.booking.findMany({
      where: {
        status: "PENDING",
        paymentDeadline: {
          lt: new Date(),
        },
      },
      select: {
        id: true,
      },
    });

    if (expiredBookings.length === 0) {
      return NextResponse.json({
        message: "No expired bookings found",
        cancelledCount: 0,
      });
    }

    const result = await prisma.booking.updateMany({
      where: {
        id: {
          in: expiredBookings.map(
            (booking) => booking.id
          ),
        },
      },
      data: {
        status: "CANCELLED",
      },
    });

    return NextResponse.json({
      message: "Expired bookings processed",
      cancelledCount: result.count,
    });
  } catch (error) {
    console.error(
      "Expire bookings error:",
      error
    );

    return NextResponse.json(
      {
        message:
          error.message ||
          "Failed to process expired bookings",
      },
      {
        status: 500,
      }
    );
  }
}