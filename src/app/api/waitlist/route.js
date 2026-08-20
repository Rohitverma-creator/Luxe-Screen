import { NextResponse } from "next/server";
import { getUserFromRequest } from "../../../lib/auth";
import prisma from "../../../lib/prisma";

export async function POST(request) {
  try {
    const user = getUserFromRequest(request);

    if (!user) {
      return NextResponse.json(
        {
          message: "Please login to join the waitlist",
        },
        { status: 401 }
      );
    }

    const body = await request.json();

    const {
      theaterId,
      bookingDate,
      startTime,
    } = body;

    if (!theaterId || !bookingDate || !startTime) {
      return NextResponse.json(
        {
          message:
            "Theatre, date and time are required",
        },
        { status: 400 }
      );
    }

    const theater = await prisma.theater.findUnique({
      where: {
        id: theaterId,
      },
    });

    if (!theater) {
      return NextResponse.json(
        {
          message: "Theatre not found",
        },
        { status: 404 }
      );
    }

    const date = new Date(bookingDate);

    if (Number.isNaN(date.getTime())) {
      return NextResponse.json(
        {
          message: "Invalid booking date",
        },
        { status: 400 }
      );
    }

    const existingWaitlist =
      await prisma.waitlist.findFirst({
        where: {
          userId: user.id,
          theaterId,
          bookingDate: date,
          startTime,
          status: "WAITING",
        },
      });

    if (existingWaitlist) {
      return NextResponse.json(
        {
          message:
            "You are already on the waitlist for this slot",
          waitlist: existingWaitlist,
        },
        { status: 409 }
      );
    }

    const waitlist = await prisma.waitlist.create({
      data: {
        userId: user.id,
        theaterId,
        bookingDate: date,
        startTime,
        status: "WAITING",
      },
      include: {
        theater: true,
      },
    });

    return NextResponse.json(
      {
        message: "Added to waitlist successfully",
        waitlist,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Waitlist error:", error);

    return NextResponse.json(
      {
        message: "Failed to join waitlist",
      },
      { status: 500 }
    );
  }
}