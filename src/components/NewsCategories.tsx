import { useState } from "react";

interface NewsCategoriesProps {
  onCategoryChange: (category: string) => void;
}

const categories = [
  { id: "all", name: "全部资讯", icon: "📰" },
  { id: "公司新闻", name: "公司新闻", icon: "🏢" },
  { id: "行业动态", name: "行业动态", icon: "📊" },
  { id: "产品资讯", name: "产品资讯", icon: "🛠️" },
  { id: "行业知识", name: "行业知识", icon: "📚" },
];

const NewsCategories = ({ onCategoryChange }: NewsCategoriesProps) => {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const handleCategoryClick = (categoryId: string) => {
    setSelectedCategory(categoryId);
    onCategoryChange(categoryId);
  };

  return (
    <div className="bg-card rounded-lg shadow-sm p-6 sticky top-24">
      <h3 className="text-xl font-bold text-foreground mb-6">新闻分类</h3>
      <div className="space-y-2">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => handleCategoryClick(category.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-md transition-all ${
              selectedCategory === category.id
                ? "bg-primary text-primary-foreground shadow-md"
                : "bg-secondary/50 text-foreground hover:bg-secondary"
            }`}
          >
            <span className="text-xl">{category.icon}</span>
            <span className="font-medium">{category.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default NewsCategories;