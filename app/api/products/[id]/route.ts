import { NextResponse, type NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdminTokenValid, ADMIN_TOKEN_HEADER } from "@/lib/admin";
import { validateProduct } from "@/lib/products-store";
import { dbDelete, dbUpdate } from "@/lib/products-db";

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

  try {
    const updated = await dbUpdate(params.id, result.data);
    revalidatePath("/", "layout");
    return NextResponse.json(updated);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Product not found.";
    return NextResponse.json({ error: message }, { status: 404 });
  }
}

export async function DELETE(_request: NextRequest, { params }: { params: { id: string } }) {
  if (!isAdminTokenValid(_request.headers.get(ADMIN_TOKEN_HEADER))) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    await dbDelete(params.id);
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Product not found.";
    return NextResponse.json({ error: message }, { status: 404 });
  }
}