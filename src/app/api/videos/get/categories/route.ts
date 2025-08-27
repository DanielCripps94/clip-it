import { NextResponse } from "next/server";
import { prisma } from "../../../../../../lib/prisma";
export async function GET() {
  console.log(
    "hit-------------------------------------------------------------------"
  );
  try {
    const categories = await prisma.category.findMany({
      select: { id: true, label: true },
    });

    return NextResponse.json(categories);
  } catch (error) {
    console.error("Error fetching categories:", error);
    return NextResponse.json(
      { error: "Failed to fetch categories" },
      { status: 500 }
    );
  }
}
