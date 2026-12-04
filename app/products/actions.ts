"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const productFieldsSchema = z.object({
  name: z.string().trim().min(1, "Nama product wajib diisi.").max(120),
  price: z
    .string()
    .trim()
    .min(1, "Harga wajib diisi.")
    .regex(/^\d+$/, "Harga harus berupa angka bulat.")
    .transform(Number)
    .refine((value) => value <= 2147483647, "Harga terlalu besar."),
});

const productIdSchema = z.string().cuid();

function redirectWithError(message: string): never {
  redirect(`/products?error=${encodeURIComponent(message)}`);
}

function parseProductFields(formData: FormData) {
  const result = productFieldsSchema.safeParse({
    name: formData.get("name"),
    price: formData.get("price"),
  });

  if (!result.success) {
    redirectWithError(result.error.issues[0]?.message ?? "Input tidak valid.");
  }

  return result.data;
}

export async function createProduct(formData: FormData) {
  const data = parseProductFields(formData);

  await prisma.product.create({ data });
  revalidatePath("/products");
  redirect("/products");
}

export async function updateProduct(formData: FormData) {
  const idResult = productIdSchema.safeParse(formData.get("productId"));

  if (!idResult.success) {
    redirectWithError("Product tidak valid.");
  }

  const data = parseProductFields(formData);

  await prisma.product.update({
    where: { id: idResult.data },
    data,
  });
  revalidatePath("/products");
  redirect("/products");
}

export async function deleteProduct(formData: FormData) {
  const idResult = productIdSchema.safeParse(formData.get("productId"));

  if (!idResult.success) {
    redirectWithError("Product tidak valid.");
  }

  await prisma.product.delete({ where: { id: idResult.data } });
  revalidatePath("/products");
  redirect("/products");
}
