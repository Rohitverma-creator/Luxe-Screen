import { NextResponse } from "next/server";
import { getUserFromRequest } from "../../../lib/auth";
import prisma from "../../../lib/prisma";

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
      theaterId,
      bookingDate,
      startTime,
      endTime,
      totalAmount,
    } = body;

    if (
      !theaterId ||
      !bookingDate ||
      !startTime ||
      !endTime ||
      totalAmount === undefined ||
      totalAmount === null
    ) {
      return NextResponse.json(
        {
          message: "All booking fields are required",
        },
        {
          status: 400,
        }
      );
    }

    const selectedDate = new Date(bookingDate);

    if (Number.isNaN(selectedDate.getTime())) {
      return NextResponse.json(
        {
          message: "Invalid booking date",
        },
        {
          status: 400,
        }
      );
    }

    const bookingDay = new Date(
      selectedDate.getFullYear(),
      selectedDate.getMonth(),
      selectedDate.getDate()
    );

    const today = new Date();

    const todayDay = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate()
    );

    if (bookingDay < todayDay) {
      return NextResponse.json(
        {
          message: "You cannot book a past date",
        },
        {
          status: 400,
        }
      );
    }

    const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;

    if (
      !timeRegex.test(startTime) ||
      !timeRegex.test(endTime)
    ) {
      return NextResponse.json(
        {
          message: "Invalid time format. Use HH:MM",
        },
        {
          status: 400,
        }
      );
    }

    const convertToMinutes = (time) => {
      const [hours, minutes] = time
        .split(":")
        .map(Number);

      return hours * 60 + minutes;
    };

    const startMinutes = convertToMinutes(startTime);
    const endMinutes = convertToMinutes(endTime);

    if (startMinutes >= endMinutes) {
      return NextResponse.json(
        {
          message: "End time must be after start time",
        },
        {
          status: 400,
        }
      );
    }

    const duration = endMinutes - startMinutes;

    if (duration < 60) {
      return NextResponse.json(
        {
          message: "Minimum booking duration is 1 hour",
        },
        {
          status: 400,
        }
      );
    }

    const amount = Number(totalAmount);

    if (!Number.isInteger(amount) || amount <= 0) {
      return NextResponse.json(
        {
          message: "Invalid booking amount",
        },
        {
          status: 400,
        }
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
          message: "Theater not found",
        },
        {
          status: 404,
        }
      );
    }

    const existingBooking =
      await prisma.booking.findFirst({
        where: {
          theaterId,
          bookingDate: selectedDate,
          status: {
            in: ["PENDING", "CONFIRMED"],
          },
          startTime: {
            lt: endTime,
          },
          endTime: {
            gt: startTime,
          },
        },
      });

    if (existingBooking) {
      return NextResponse.json(
        {
          message:
            "This theatre is already booked for the selected time slot. Please choose another time.",
        },
        {
          status: 409,
        }
      );
    }
    const paymentDeadline = new Date(
      Date.now() + 10 * 60 * 1000
    );

    const booking = await prisma.booking.create({
      data: {
        userId: user.id,
        theaterId,
        bookingDate: selectedDate,
        startTime,
        endTime,
        totalAmount: amount,
        status: "PENDING",
        paymentDeadline,
      },
    });
    return NextResponse.json(
      {
        message: "Booking created successfully",
        booking,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error("Booking creation error:", error);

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

export async function GET(request) {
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

    const bookings = await prisma.booking.findMany({
      where: {
        userId: user.id,
      },
      include: {
        theater: true,
        payment: true,
        addons: {
          include: {
            addon: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json({
      message: "Bookings fetched successfully",
      bookings,
    });
  } catch (error) {
    console.error("Get bookings error:", error);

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