import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

// 案例数据（与 CaseGrid.tsx 保持一致）
const caseItems = [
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
];

const Home = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative h-[700px] flex items-center justify-center overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80')",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-accent/90 to-accent/40"></div>
          </div>
          
          <div className="relative z-10 max-w-6xl mx-auto px-6 text-left">
            <h1 className="text-7xl font-bold text-primary-foreground mb-4">
              正大门窗承诺
            </h1>
            <h2 className="text-5xl font-bold text-primary mb-8">
              玻璃质保<span className="text-8xl mx-4">15</span>年
            </h2>
            <p className="text-xl text-primary-foreground/90">
              高端门窗定制，提供全屋门窗解决方案
            </p>
          </div>
        </section>

        {/* About Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <p className="text-sm text-muted-foreground mb-2">About us</p>
              <h2 className="text-4xl font-bold text-foreground mb-4">
                高端门窗定制专家，提供全屋门窗解决方案
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                做更好的门窗，守护我们的家园和家人，这正是正大门窗的使命！
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl text-primary">🏠</span>
                </div>
                <h3 className="text-xl font-bold mb-2">全屋定制</h3>
                <p className="text-muted-foreground">根据户型量身定制，完美融合</p>
              </div>
              
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl text-primary">⚙️</span>
                </div>
                <h3 className="text-xl font-bold mb-2">产品系统</h3>
                <p className="text-muted-foreground">多样化产品满足不同需求</p>
              </div>
              
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl text-primary">🛠️</span>
                </div>
                <h3 className="text-xl font-bold mb-2">服务系统</h3>
                <p className="text-muted-foreground">专业团队全程服务保障</p>
              </div>
            </div>
          </div>
        </section>

        {/* System Section */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <p className="text-sm text-muted-foreground mb-2">Zhengda</p>
              <h2 className="text-4xl font-bold text-foreground mb-4">
                系统门窗领导者
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                因地制宜，按需定制，适度用材，以最小能耗达成节能环保与居住舒适度之间的平衡
              </p>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto mt-2">
                让国人用上适应当地气候、功能需求及生活场景需求匹配的节能隔热门窗
              </p>
            </div>
            <div className="text-center mt-8">
              <Link to="/about">
                <Button variant="default" size="lg">
                  查看详情 <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <p className="text-sm text-muted-foreground mb-2">Zhengda Product</p>
              <h2 className="text-4xl font-bold mb-4">
                产品系列
              </h2>
              <p className="text-lg text-muted-foreground">
                正大门窗·中国高端门窗行业专家
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "客厅空间", desc: "优异型材结构设计，安全美观", img: "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800&q=80" },
                { title: "阳台空间", desc: "精湛的工艺品质，严谨的型材结构", img: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80" },
                { title: "卧室空间", desc: "静音隔热，打造舒适睡眠环境", img: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80" },
              ].map((item, index) => (
                <Link 
                  key={index}
                  to="/products"
                  className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img 
                      src={item.img} 
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-accent/90 to-transparent flex flex-col justify-end p-6">
                    <h3 className="text-2xl font-bold text-primary-foreground mb-2">{item.title}</h3>
                    <p className="text-sm text-primary-foreground/80">{item.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Cases Section */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">工程案例</h2>
              <p className="text-lg text-muted-foreground">
                在追求产品品质的道路上，我们一直走在行业前沿
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {caseItems.map((item) => (
                <Link
                  key={item.id}
                  to="/cases"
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

            <div className="text-center mt-12">
              <Link to="/cases">
                <Button variant="default" size="lg">
                  查看更多案例 <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Home;
