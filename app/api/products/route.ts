import { NextResponse, type NextRequest } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdminTokenValid, ADMIN_TOKEN_HEADER } from "@/lib/admin";
import {
  mapInputToProduct,
  readStore,
  uniqueSlug,
  validateProduct,
  writeStore,
} from "@/lib/products-store";

export async function GET() {
  const products = await readStore();
  return NextResponse.json(products);
}

export async function POST(request: NextRequest) {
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
  const product = mapInputToProduct(
    result.data,
    `p${Date.now()}`,
    uniqueSlug(
      `${result.data.brand} ${result.data.name}`,
      products.map((p) => p.slug)
    )
  );

  await writeStore([product, ...products]);
  revalidatePath("/", "layout");

  return NextResponse.json(product, { status: 201 });
}