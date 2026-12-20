import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getProductById } from "@/lib/products";

const ALLOWED_PAYMENT_METHODS = new Set(["cod", "card"]);

type OrderItemInput = {
  productId?: unknown;
  size?: unknown;
  color?: unknown;
  quantity?: unknown;
};

type ValidatedOrderItem = {
  productId: number;
  name: string;
  price: number;
  size: string;
  color: string;
  quantity: number;
};

function readRequiredString(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function readOptionalString(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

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
    let body: Record<string, unknown>;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON payload." },
        { status: 400 }
      );
    }

    const name = readRequiredString(body.name);
    const phone = readRequiredString(body.phone);
    const phone2 = readOptionalString(body.phone2);
    const governorate = readRequiredString(body.governorate);
    const city = readRequiredString(body.city);
    const address = readRequiredString(body.address);
    const notes = readOptionalString(body.notes);
    const paymentMethod =
      typeof body.paymentMethod === "string" ? body.paymentMethod : "cod";
    const items = body.items;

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

    if (!ALLOWED_PAYMENT_METHODS.has(paymentMethod)) {
      return NextResponse.json(
        { error: "Invalid payment method." },
        { status: 400 }
      );
    }

    const validatedItems: ValidatedOrderItem[] = [];

    for (const rawItem of items as OrderItemInput[]) {
      const productId = Number(rawItem?.productId);
      const product = Number.isInteger(productId)
        ? getProductById(productId)
        : undefined;

      if (!product) {
        return NextResponse.json(
          { error: `Invalid product ID: ${String(rawItem?.productId)}.` },
          { status: 400 }
        );
      }

      const size = readRequiredString(rawItem?.size);
      const color = readRequiredString(rawItem?.color);
      const quantity =
        rawItem?.quantity === undefined || rawItem?.quantity === null
          ? 1
          : Number(rawItem.quantity);

      if (!size || !color) {
        return NextResponse.json(
          { error: `Missing size or color for ${product.name}.` },
          { status: 400 }
        );
      }

      if (!Number.isInteger(quantity) || quantity < 1) {
        return NextResponse.json(
          { error: `Invalid quantity for ${product.name}.` },
          { status: 400 }
        );
      }

      validatedItems.push({
        productId: product.id,
        name: product.name,
        price: product.price,
        size,
        color,
        quantity,
      });
    }

    const total = validatedItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const order = await prisma.order.create({
      data: {
        name,
        phone,
        phone2,
        governorate,
        city,
        address,
        notes,
        paymentMethod,
        total,
        items: {
          create: validatedItems,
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