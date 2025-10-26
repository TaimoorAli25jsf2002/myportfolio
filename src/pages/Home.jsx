import { useState } from "react";
import Card from "../components/Card";
import CategoryFilter from "../components/CategoryFilter";
import { linksData } from "../data/links";

export default function Home() {
  const categories = ["All", ...new Set(linksData.map(link => link.category))];
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredLinks =
    selectedCategory === "All"
      ? linksData
      : linksData.filter(link => link.category === selectedCategory);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">
        My Navttc MERN Portfolio at Gift University
      </h1>

      <CategoryFilter
        categories={categories}
        selected={selectedCategory}
        onSelect={setSelectedCategory}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredLinks.map(link => (
          <Card key={link.id} {...link} />
        ))}
      </div>
    </div>
  );
}
