import { NextResponse } from "next/server";
import prisma from "../../../lib/prisma";

export async function POST(request) {
  try {
    const body = await request.json();

    const {
      name,
      type,
      price,
      description,
    } = body;

    if (!name || !type || price === undefined) {
      return NextResponse.json(
        {
          message: "Name, type and price are required",
        },
        {
          status: 400,
        }
      );
    }

    const addon = await prisma.addon.create({
      data: {
        name,
        type,
        price: Number(price),
        description,
      },
    });

    return NextResponse.json(
      {
        message: "Addon created successfully",
        addon,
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
    const addons = await prisma.addon.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json({
      addons,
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