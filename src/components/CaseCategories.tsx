import { useState } from "react";

interface Category {
  id: string;
  name: string;
}

const categories: Category[] = [
  { id: "villa", name: "别墅" },
  { id: "residential", name: "住宅" },
  { id: "commercial", name: "商业" },
];

const CaseCategories = ({ onCategoryChange }: { onCategoryChange: (category: string) => void }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const handleCategoryClick = (categoryId: string) => {
    setSelectedCategory(categoryId);
    onCategoryChange(categoryId);
  };

  return (
    <div className="bg-primary text-primary-foreground p-8">
      <h3 className="text-xl font-bold mb-6 pb-4 border-b border-primary-foreground/20">
        案例分类
      </h3>
      <ul className="space-y-4">
        <li>
          <button
            onClick={() => handleCategoryClick("all")}
            className={`text-left w-full py-2 px-4 transition-colors ${
              selectedCategory === "all" ? "bg-primary-foreground/10" : "hover:bg-primary-foreground/5"
            }`}
          >
            - 全部
          </button>
        </li>
        {categories.map((category) => (
          <li key={category.id}>
            <button
              onClick={() => handleCategoryClick(category.id)}
              className={`text-left w-full py-2 px-4 transition-colors ${
                selectedCategory === category.id ? "bg-primary-foreground/10" : "hover:bg-primary-foreground/5"
              }`}
            >
              - {category.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CaseCategories;
