import { NextResponse } from "next/server";
import { timingSafeEqual } from "crypto";
import { z } from "zod";

/**
 * Guards write endpoints. Requests must send `Authorization: Bearer <ADMIN_API_KEY>`.
 * If ADMIN_API_KEY is not configured, all writes are refused.
 * Returns a response to send back when unauthorised, or null when allowed.
 */
export function requireAdmin(request: Request): NextResponse | null {
  const key = process.env.ADMIN_API_KEY;
  const header = request.headers.get("authorization") ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";

  if (!key || !token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const a = Buffer.from(token);
  const b = Buffer.from(key);
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return null;
}

export const productCreateSchema = z
  .object({
    name: z.string().min(1).max(200),
    description: z.string().max(5000).optional(),
    price: z.number().nonnegative(),
    imageUrl: z.string().min(1).max(2000),
    stock: z.number().int().nonnegative().optional(),
    categoryId: z.string().min(1),
  })
  .strict();

export const productUpdateSchema = productCreateSchema.partial();

export const categoryCreateSchema = z
  .object({
    name: z.string().min(1).max(100),
    slug: z
      .string()
      .min(1)
      .max(100)
      .regex(/^[a-z0-9-]+$/),
  })
  .strict();
