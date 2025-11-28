import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NewsCategories from "@/components/NewsCategories";
import { Link } from "react-router-dom";

interface NewsItem {
  id: number;
  title: string;
  date: string;
  excerpt: string;
  image: string;
  category: string;
}

const newsItems: NewsItem[] = [
  {
    id: 1,
    title: "正大门窗2024年全国营销峰会圆满举行",
    date: "2024-03-15",
    excerpt: "面对动荡的市场，2024年，正大门窗穿越周期，拥抱变化，开辟道路，将挑战和考验，转化为机遇和收获！",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
    category: "公司新闻",
  },
  {
    id: 2,
    title: "正大门窗荣获中国门窗行业十大品牌称号",
    date: "2024-02-28",
    excerpt: "在2024年度中国门窗行业评选中，正大门窗凭借卓越的产品品质和服务，荣获中国门窗行业十大品牌荣誉称号。",
    image: "https://images.unsplash.com/photo-1551135049-8a33b5883817?w=800&q=80",
    category: "行业动态",
  },
  {
    id: 3,
    title: "新品发布：智能节能系统门窗上市",
    date: "2024-02-10",
    excerpt: "正大门窗推出全新智能节能系统门窗，集智能控制、节能环保于一体，为用户带来更舒适的居住体验。",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80",
    category: "产品资讯",
  },
  {
    id: 4,
    title: "正大门窗携手公益组织，助力乡村建设",
    date: "2024-01-20",
    excerpt: "正大门窗积极履行社会责任，与公益组织合作，为偏远地区学校捐赠优质门窗产品，改善教学环境。",
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80",
    category: "公司新闻",
  },
  {
    id: 5,
    title: "门窗选购指南：如何选择适合自己的门窗",
    date: "2024-01-05",
    excerpt: "本文从材质、性能、价格等多个维度，为消费者提供专业的门窗选购建议，帮助您选择最适合的产品。",
    image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80",
    category: "行业知识",
  },
  {
    id: 6,
    title: "正大门窗通过ISO9001质量管理体系认证",
    date: "2023-12-18",
    excerpt: "正大门窗顺利通过ISO9001质量管理体系认证，标志着公司在质量管理方面达到国际标准。",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
    category: "公司新闻",
  },
];

const News = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const filteredNews = selectedCategory === "all" 
    ? newsItems 
    : newsItems.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1920&q=80')",
            }}
          >
            <div className="absolute inset-0 bg-accent/70"></div>
          </div>
          
          <div className="relative z-10 text-center">
            <h1 className="text-5xl font-bold text-primary-foreground mb-4">News</h1>
            <p className="text-xl text-primary-foreground/90 mb-2">
              更多正大门窗资讯，尽在这里。
            </p>
            <p className="text-sm text-primary-foreground/70">More Zhengda news.</p>
          </div>
        </section>

        {/* News Content with Categories */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <p className="text-sm text-muted-foreground mb-2">latest news</p>
              <h2 className="text-4xl font-bold">
                正大门窗<span className="text-primary">新闻资讯</span>
              </h2>
            </div>

            <div className="mb-6 text-sm text-muted-foreground">
              您现在的位置：<span className="text-foreground">首页</span> &gt; 新闻资讯
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
              {/* Categories Sidebar */}
              <aside className="lg:w-80 flex-shrink-0">
                <NewsCategories onCategoryChange={setSelectedCategory} />
              </aside>

              {/* News Grid */}
              <div className="flex-1">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {filteredNews.map((item) => (
                    <Link
                      key={item.id}
                      to={`/news/${item.id}`}
                      className="group bg-card rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
                    >
                      <div className="aspect-[16/10] overflow-hidden">
                        <img 
                          src={item.image} 
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-xs text-primary font-medium">{item.category}</span>
                          <span className="text-xs text-muted-foreground">{item.date}</span>
                        </div>
                        <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                          {item.title}
                        </h3>
                        <p className="text-sm text-muted-foreground line-clamp-3">
                          {item.excerpt}
                        </p>
                        <span className="inline-block mt-4 text-sm text-primary">
                          查看详情 →
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default News;
