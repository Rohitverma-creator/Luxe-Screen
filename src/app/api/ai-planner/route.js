import { NextResponse } from "next/server";
import Groq from "groq-sdk";
import prisma from "../../../lib/prisma"

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(request) {
  try {
    const body = await request.json();

    const { occasion, budget, guests } = body;

    if (!occasion || !budget || !guests) {
      return NextResponse.json(
        {
          message:
            "Occasion, budget and guests are required",
        },
        { status: 400 }
      );
    }

    const budgetAmount = Number(budget);
    const guestCount = Number(guests);

    if (
      !Number.isFinite(budgetAmount) ||
      budgetAmount <= 0
    ) {
      return NextResponse.json(
        { message: "Invalid budget" },
        { status: 400 }
      );
    }

    if (
      !Number.isFinite(guestCount) ||
      guestCount <= 0
    ) {
      return NextResponse.json(
        { message: "Invalid guest count" },
        { status: 400 }
      );
    }


    const theatres = await prisma.theater.findMany({
      orderBy: {
        basePrice: "asc",
      },
    });

    const addons = await prisma.addon.findMany({
      orderBy: {
        price: "asc",
      },
    });

    if (theatres.length === 0) {
      return NextResponse.json(
        {
          message: "No theatres available",
        },
        { status: 404 }
      );
    }

    if (addons.length === 0) {
      return NextResponse.json(
        {
          message: "No addons available",
        },
        { status: 404 }
      );
    }

    const prompt = `
You are an AI experience planner for a luxury private theatre booking platform.

User requirements:
- Occasion: ${occasion}
- Budget: ₹${budgetAmount}
- Guests: ${guestCount}

Available theatres:
${JSON.stringify(theatres)}

Available addons:
${JSON.stringify(addons)}

Your task:
1. Recommend ONE theatre.
2. Recommend suitable addons for the occasion.
3. Make sure theatre capacity is enough for the guests.
4. Try to keep the total within the user's budget.
5. Calculate the estimated total correctly.
6. Never invent a theatre or addon.
7. Only select theatres and addons from the provided data.
8. Give a short reason for the recommendation.

Return ONLY valid JSON in exactly this format:

{
  "theaterId": "actual-theater-id",
  "addonIds": ["actual-addon-id"],
  "reason": "short explanation",
  "estimatedTotal": 0
}

If no theatre can satisfy the guest capacity and budget, return:

{
  "theaterId": null,
  "addonIds": [],
  "reason": "explanation",
  "estimatedTotal": 0
}
`;

    const completion =
      await groq.chat.completions.create({
        model: "openai/gpt-oss-20b",
        temperature: 0.2,
        messages: [
          {
            role: "system",
            content:
              "You are a precise booking recommendation assistant. Return only valid JSON.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
      });

    const content =
      completion.choices[0]?.message?.content;

    if (!content) {
      throw new Error(
        "AI did not return a recommendation"
      );
    }

    let recommendation;

    try {
      recommendation = JSON.parse(content);
    } catch {
      console.error(
        "Invalid AI response:",
        content
      );

      throw new Error(
        "AI returned invalid response"
      );
    }

    // Validate AI-selected theatre
    const selectedTheatre =
      theatres.find(
        (theatre) =>
          theatre.id === recommendation.theaterId
      );

    if (!selectedTheatre) {
      return NextResponse.json({
        recommendation: {
          theater: null,
          addons: [],
          reason:
            recommendation.reason ||
            "No suitable theatre found.",
          estimatedTotal: 0,
        },
      });
    }

    // Validate capacity
    if (
      selectedTheatre.maxCapacity <
      guestCount
    ) {
      return NextResponse.json({
        recommendation: {
          theater: null,
          addons: [],
          reason:
            "The recommended theatre does not have enough capacity for the selected guests.",
          estimatedTotal: 0,
        },
      });
    }

    // Validate addons from database
    const selectedAddons =
      addons.filter((addon) =>
        recommendation.addonIds?.includes(
          addon.id
        )
      );

    const addonsTotal =
      selectedAddons.reduce(
        (sum, addon) =>
          sum + addon.price,
        0
      );

    const estimatedTotal =
      selectedTheatre.basePrice +
      addonsTotal;

    // Backend safety check for budget
    if (estimatedTotal > budgetAmount) {
      return NextResponse.json({
        recommendation: {
          theater: null,
          addons: [],
          reason:
            "No suitable combination fits within the selected budget.",
          estimatedTotal: 0,
        },
      });
    }

    return NextResponse.json({
      recommendation: {
        theater: selectedTheatre,
        addons: selectedAddons,
        reason:
          recommendation.reason ||
          "This experience matches your requirements.",
        estimatedTotal,
      },
    });
  } catch (error) {
    console.error(
      "AI Planner Error:",
      error
    );

    return NextResponse.json(
      {
        message:
          error.message ||
          "Failed to generate recommendation",
      },
      { status: 500 }
    );
  }
}