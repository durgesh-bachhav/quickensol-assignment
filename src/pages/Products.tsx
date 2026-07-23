import { useMemo, useCallback, useState } from 'react';
import { useFetch } from '../hooks/useFetch';
import { getProducts, getCategories } from '../services/api';
import ProductCard from '../components/ProductCard/ProductCard';
import CategoryFilter from '../components/CategoryFilter/CategoryFilter';

interface Product {
  id: number;
  title: string;
  price: number;
  category: string;
  image: string;
  description: string;
  rating: { rate: number; count: number };
}

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const fetchProducts = useCallback(() => getProducts(), []);
  const fetchCategories = useCallback(() => getCategories(), []);

  const { data: products, loading: productsLoading, error: productsError } = useFetch<Product[]>(fetchProducts);
  const { data: categories, loading: categoriesLoading, error: categoriesError } = useFetch<string[]>(fetchCategories);

  const filteredProducts = useMemo(() => {
    if (!products) return [];
    if (selectedCategory === 'all') return products;
    return products.filter((p) => p.category === selectedCategory);
  }, [products, selectedCategory]);

  if (productsLoading || categoriesLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-lg text-gray-500">Loading products...</p>
      </div>
    );
  }

  if (productsError || categoriesError) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-lg text-red-500">Failed to fetch products</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-900">Category Filter</h2>
        <div className="mt-3">
          <CategoryFilter
            categories={categories || []}
            selected={selectedCategory}
            onSelect={setSelectedCategory}
          />
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <p className="text-center text-gray-500">No products found.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              title={product.title}
              price={product.price}
              image={product.image}
              category={product.category}
              description={product.description}
              rating={product.rating}
            />
          ))}
        </div>
      )}
    </div>
  );
}
