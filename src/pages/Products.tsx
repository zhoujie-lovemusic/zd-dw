import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

interface Product {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
}

const products: Product[] = [
  {
    id: 1,
    title: "推拉门系列",
    category: "客厅空间",
    description: "大气美观，采光通透，适用于客厅、阳台等空间",
    image: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800&q=80",
  },
  {
    id: 2,
    title: "平开窗系列",
    category: "卧室空间",
    description: "密封性强，隔音隔热，营造安静舒适的居住环境",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80",
  },
  {
    id: 3,
    title: "折叠门系列",
    category: "阳台空间",
    description: "灵活多变，节省空间，开启方式独特美观",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80",
  },
  {
    id: 4,
    title: "提升推拉门",
    category: "客厅空间",
    description: "高端大气，开启顺畅，适合大开间设计",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
  },
  {
    id: 5,
    title: "内开内倒窗",
    category: "卧室空间",
    description: "通风换气，安全防护，多功能开启方式",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
  },
  {
    id: 6,
    title: "阳光房系统",
    category: "阳台空间",
    description: "全景视野，亲近自然，打造惬意休闲空间",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80",
  },
];

const Products = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80')",
            }}
          >
            <div className="absolute inset-0 bg-accent/70"></div>
          </div>
          
          <div className="relative z-10 text-center">
            <h1 className="text-5xl font-bold text-primary-foreground mb-4">产品中心</h1>
            <p className="text-xl text-primary-foreground/90">Products</p>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-6">
            <div className="mb-6 text-sm text-muted-foreground">
              您现在的位置：<span className="text-foreground">首页</span> &gt; 产品中心
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <Link 
                  key={product.id}
                  to={`/products/${product.id}`}
                  className="group bg-card rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img 
                      src={product.image} 
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <div className="text-xs text-primary font-medium mb-2">{product.category}</div>
                    <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {product.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{product.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Products;
