import { NextResponse } from "next/server";
import { getUserFromRequest } from "../../../../lib/auth";
import prisma from "../../../../lib/prisma";

export async function DELETE(request, { params }) {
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

    const waitlist = await prisma.waitlist.findUnique({
      where: {
        id,
      },
    });

    if (!waitlist) {
      return NextResponse.json(
        {
          message: "Waitlist entry not found",
        },
        {
          status: 404,
        }
      );
    }

    if (waitlist.userId !== user.id) {
      return NextResponse.json(
        {
          message: "You cannot remove this waitlist entry",
        },
        {
          status: 403,
        }
      );
    }

    await prisma.waitlist.delete({
      where: {
        id,
      },
    });

    return NextResponse.json({
      message: "Removed from waitlist successfully",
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