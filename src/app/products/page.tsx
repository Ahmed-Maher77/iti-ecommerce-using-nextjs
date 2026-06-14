import type { Metadata } from 'next';
import Container from '@/components/Container';
import ProductCard from '@/components/ProductCard';
import { Product } from '@/types/product';

export const metadata: Metadata = {
  title: 'All Products',
  description: 'Browse all premium products available on ShopSphere. High quality items at discounted rates.',
};

async function getProducts(): Promise<Product[]> {
  const res = await fetch('https://dummyjson.com/products', {
    cache: 'force-cache',
  });
  if (!res.ok) {
    throw new Error('Failed to fetch products');
  }
  const data = await res.json();
  return data.products;
}

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="py-12 md:py-20">
      <Container>
        <div className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-4xl">
            All Products
          </h1>
          <p className="mt-2 text-sm text-[var(--color-text-muted)]">
            Showing {products.length} of our premium collection items
          </p>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <svg className="w-16 h-16 text-[var(--color-border-strong)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
            <h2 className="mt-4 text-xl font-bold text-[var(--color-text-primary)]">No products found</h2>
            <p className="mt-2 text-sm text-[var(--color-text-muted)]">Please check back later or refresh the page.</p>
          </div>
        )}
      </Container>
    </div>
  );
}
