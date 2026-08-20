import { NextResponse } from "next/server";
import prisma from "../../../lib/prisma";

export async function POST(request) {
  try {
    const body = await request.json();

    const {
      name,
      basePrice,
      maxCapacity,
      screen,
      sound,
    } = body;

    if (
      !name ||
      !basePrice ||
      !maxCapacity ||
      !screen ||
      !sound
    ) {
      return NextResponse.json(
        {
          message: "All fields are required",
        },
        {
          status: 400,
        }
      );
    }

    const theater = await prisma.theater.create({
      data: {
        name,
        basePrice: Number(basePrice),
        maxCapacity: Number(maxCapacity),
        screen,
        sound,
      },
    });

    return NextResponse.json(
      {
        message: "Theater created successfully",
        theater,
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



export async function GET() {
  try {
    const theaters = await prisma.theater.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json({
      theaters,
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