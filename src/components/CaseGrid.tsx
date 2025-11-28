import { Link } from "react-router-dom";

interface CaseItem {
  id: number;
  title: string;
  category: string;
  image: string;
}

const caseItems: CaseItem[] = [
  {
    id: 1,
    title: "湘银星城",
    category: "residential",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
  },
  {
    id: 2,
    title: "海景别墅",
    category: "villa",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
  },
  {
    id: 3,
    title: "中海金玺",
    category: "residential",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
  },
  {
    id: 4,
    title: "江南大院",
    category: "villa",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80",
  },
  {
    id: 5,
    title: "商业中心",
    category: "commercial",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
  },
  {
    id: 6,
    title: "现代住宅",
    category: "residential",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
  },
  {
    id: 7,
    title: "度假别墅",
    category: "villa",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
  },
  {
    id: 8,
    title: "办公大楼",
    category: "commercial",
    image: "https://images.unsplash.com/photo-1577495508048-b635879837f1?w=800&q=80",
  },
  {
    id: 9,
    title: "高端住宅",
    category: "residential",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80",
  },
];

const CaseGrid = ({ selectedCategory }: { selectedCategory: string }) => {
  const filteredCases = selectedCategory === "all" 
    ? caseItems 
    : caseItems.filter(item => item.category === selectedCategory);

  return (
    <div className="flex-1 p-8">
      <div className="mb-6 text-sm text-muted-foreground">
        您现在的位置：<span className="text-foreground">首页</span> &gt; 工程案例
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCases.map((item) => (
          <Link 
            key={item.id}
            to={`/cases/${item.id}`}
            className="group cursor-pointer overflow-hidden bg-card rounded-lg shadow-sm hover:shadow-lg transition-all duration-300"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img 
                src={item.image} 
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="p-4 text-center">
              <h3 className="text-lg font-medium text-foreground group-hover:text-primary transition-colors">
                {item.title}
              </h3>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CaseGrid;
