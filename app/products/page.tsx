import { prisma } from "@/lib/prisma";
import { connection } from "next/server";

export const instant = false;
import {
  createProduct,
  deleteProduct,
  updateProduct,
} from "./actions";

type ProductsPageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  await connection();

  const [{ error }, products] = await Promise.all([
    searchParams,
    prisma.product.findMany({ orderBy: { createdAt: "desc" } }),
  ]);

  return (
    <main className="mx-auto w-full max-w-5xl space-y-8 px-6 py-12">
      <header>
        <p className="text-sm font-medium text-zinc-500">Product management</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">
          Products
        </h1>
        <p className="mt-2 text-zinc-600">
          Tambah, edit, dan hapus product yang tersimpan di PostgreSQL.
        </p>
      </header>

      {error ? (
        <p className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </p>
      ) : null}

      <section className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold">Tambah product</h2>
        <form action={createProduct} className="mt-4 grid gap-4 sm:grid-cols-3">
          <label className="grid gap-2 text-sm font-medium">
            Nama
            <input
              required
              name="name"
              type="text"
              maxLength={120}
              className="rounded-lg border border-zinc-300 px-3 py-2 font-normal"
            />
          </label>
          <label className="grid gap-2 text-sm font-medium">
            Harga
            <input
              required
              name="price"
              type="number"
              min="0"
              step="1"
              className="rounded-lg border border-zinc-300 px-3 py-2 font-normal"
            />
          </label>
          <button
            type="submit"
            className="self-end rounded-lg bg-black px-4 py-2 font-medium text-white hover:bg-zinc-800"
          >
            Tambah
          </button>
        </form>
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Daftar product</h2>
        {products.length === 0 ? (
          <p className="rounded-xl border border-dashed border-zinc-300 p-8 text-center text-zinc-500">
            Belum ada product.
          </p>
        ) : (
          <div className="grid gap-4">
            {products.map((product) => (
              <article
                key={product.id}
                className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm"
              >
                <form action={updateProduct} className="grid gap-4 sm:grid-cols-[1fr_180px_auto_auto] sm:items-end">
                  <input type="hidden" name="productId" value={product.id} />
                  <label className="grid gap-2 text-sm font-medium">
                    Nama
                    <input
                      required
                      name="name"
                      type="text"
                      maxLength={120}
                      defaultValue={product.name}
                      className="rounded-lg border border-zinc-300 px-3 py-2 font-normal"
                    />
                  </label>
                  <label className="grid gap-2 text-sm font-medium">
                    Harga
                    <input
                      required
                      name="price"
                      type="number"
                      min="0"
                      step="1"
                      defaultValue={product.price}
                      className="rounded-lg border border-zinc-300 px-3 py-2 font-normal"
                    />
                  </label>
                  <button
                    type="submit"
                    className="rounded-lg border border-zinc-300 px-4 py-2 font-medium hover:bg-zinc-100"
                  >
                    Simpan
                  </button>
                </form>
                <form action={deleteProduct} className="mt-3">
                  <input type="hidden" name="productId" value={product.id} />
                  <button
                    type="submit"
                    className="text-sm font-medium text-red-600 hover:text-red-800"
                  >
                    Hapus product
                  </button>
                </form>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
