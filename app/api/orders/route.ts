import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const password = request.headers.get("x-admin-password");

    if (!process.env.ADMIN_PASSWORD || password !== process.env.ADMIN_PASSWORD) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const orders = await prisma.order.findMany({
      include: {
        items: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json({ orders });
  } catch (error) {
    console.error("Get orders error:", error);

    return NextResponse.json(
      { error: "Could not load orders." },
      { status: 500 }
    );
  }
}
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      name,
      phone,
      phone2,
      governorate,
      city,
      address,
      notes,
      paymentMethod,
      items,
    } = body;

    if (
      !name ||
      !phone ||
      !governorate ||
      !city ||
      !address ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return NextResponse.json(
        { error: "Please complete all required fields." },
        { status: 400 }
      );
    }

    const total = items.reduce(
      (sum: number, item: any) =>
        sum + Number(item.price) * Number(item.quantity || 1),
      0
    );

    const order = await prisma.order.create({
      data: {
        name,
        phone,
        phone2: phone2 || null,
        governorate,
        city,
        address,
        notes: notes || null,
        paymentMethod: paymentMethod || "cod",
        total,
        items: {
          create: items.map((item: any) => ({
            productId: Number(item.productId),
            name: item.name,
            price: Number(item.price),
            size: item.size,
            color: item.color,
            quantity: Number(item.quantity || 1),
          })),
        },
      },
    });

    return NextResponse.json(
      { success: true, orderId: order.id },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create order error:", error);

    return NextResponse.json(
      { error: "Could not create order." },
      { status: 500 }
    );
  }
}