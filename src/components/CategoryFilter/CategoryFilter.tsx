interface CategoryFilterProps {
  categories: string[];
  selected: string;
  onSelect: (category: string) => void;
}

const LABEL_MAP: Record<string, string> = {
  all: 'All Products',
  electronics: 'Electronics',
  jewelery: 'Jewelery',
  "men's clothing": "Men's Clothing",
  "women's clothing": "Women's Clothing",
};

export default function CategoryFilter({ categories, selected, onSelect }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onSelect('all')}
        className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
          selected === 'all'
            ? 'bg-indigo-600 text-white'
            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
        }`}
      >
        All Products
      </button>
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`rounded-full px-4 py-1.5 text-sm font-medium capitalize transition-colors ${
            selected === cat
              ? 'bg-indigo-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          {LABEL_MAP[cat] || cat}
        </button>
      ))}
    </div>
  );
}
