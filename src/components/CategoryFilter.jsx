// 

export default function CategoryFilter({ categories, selected, onSelect }) {
  return (
    <div
      className="w-full flex justify-center flex-wrap gap-3 mb-6 px-4"
      role="tablist"
      aria-label="Categories"
    >
      {categories.map((cat) => {
        const isActive = selected === cat;
        return (
          <button
            key={cat}
            type="button"
            onClick={() => onSelect(cat)}
            aria-pressed={isActive}
            className={
              "inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 " +
              (isActive
                ? "bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white shadow-md transform -translate-y-0.5 ring-2 ring-offset-2 ring-indigo-300"
                : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 hover:shadow-sm")
            }
          >
            <span className="leading-none">{cat}</span>
          </button>
        );
      })}
    </div>
  );
}
