import { NextResponse } from "next/server";
import { getUserFromRequest } from "../../../../../lib/auth";
import prisma from "../../../../../lib/prisma";

export async function POST(request, { params }) {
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

    const body = await request.json();

    const { addonId, quantity = 1 } = body;

    if (!addonId) {
      return NextResponse.json(
        {
          message: "Addon ID is required",
        },
        {
          status: 400,
        }
      );
    }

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
          message: "You cannot modify this booking",
        },
        {
          status: 403,
        }
      );
    }

    const addon = await prisma.addon.findUnique({
      where: {
        id: addonId,
      },
    });

    if (!addon) {
      return NextResponse.json(
        {
          message: "Addon not found",
        },
        {
          status: 404,
        }
      );
    }

    const bookingAddon = await prisma.bookingAddon.create({
      data: {
        bookingId: id,
        addonId,
        quantity: Number(quantity),
      },
      include: {
        addon: true,
      },
    });

    const allBookingAddons = await prisma.bookingAddon.findMany({
      where: {
        bookingId: id,
      },
      include: {
        addon: true,
      },
    });

    const addonTotal = allBookingAddons.reduce(
      (total, item) => {
        return total + item.addon.price * item.quantity;
      },
      0
    );

    const totalAmount = booking.totalAmount + addon.price * Number(quantity);

    const updatedBooking = await prisma.booking.update({
      where: {
        id,
      },
      data: {
        totalAmount,
      },
    });

    return NextResponse.json(
      {
        message: "Addon added to booking successfully",
        bookingAddon,
        booking: updatedBooking,
        addonTotal,
      },
      {
        status: 201,
      }
    );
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

export async function GET(request, { params }) {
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
          message: "You cannot view this booking",
        },
        {
          status: 403,
        }
      );
    }

    const bookingAddons = await prisma.bookingAddon.findMany({
      where: {
        bookingId: id,
      },
      include: {
        addon: true,
      },
    });

    return NextResponse.json({
      bookingAddons,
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