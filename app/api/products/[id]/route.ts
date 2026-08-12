import { NextResponse, type NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdminTokenValid, ADMIN_TOKEN_HEADER } from "@/lib/admin";
import { readStore, validateProduct, writeStore } from "@/lib/products-store";

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  if (!isAdminTokenValid(request.headers.get(ADMIN_TOKEN_HEADER))) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const result = validateProduct(body);
  if (!result.ok) {
    return NextResponse.json({ error: result.errors.join(" ") }, { status: 400 });
  }

  const products = await readStore();
  const index = products.findIndex((p) => p.id === params.id);
  if (index === -1) {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }

  const updated = { ...products[index], ...result.data };
  products[index] = updated;

  await writeStore(products);
  revalidatePath("/", "layout");

  return NextResponse.json(updated);
}

export async function DELETE(_request: NextRequest, { params }: { params: { id: string } }) {
  if (!isAdminTokenValid(_request.headers.get(ADMIN_TOKEN_HEADER))) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const products = await readStore();
  if (!products.some((p) => p.id === params.id)) {
    return NextResponse.json({ error: "Product not found." }, { status: 404 });
  }

  await writeStore(products.filter((p) => p.id !== params.id));
  revalidatePath("/", "layout");

  return NextResponse.json({ ok: true });
}