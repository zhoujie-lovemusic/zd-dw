import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const ProductDetail = () => {
  const { id } = useParams();

  const productDetails = {
    1: {
      title: "推拉门系列",
      category: "客厅空间",
      images: [
        "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1200&q=80",
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
        "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80",
      ],
      description: "推拉门系列采用优质铝合金型材，表面经过多道工序处理，具有优异的耐候性和装饰性。大面积玻璃设计，最大限度引入自然光线，让室内空间更加通透明亮。",
      features: [
        "优质铝合金型材，坚固耐用",
        "多腔体结构设计，隔热保温",
        "静音滑轮系统，开启顺滑",
        "多种颜色可选，满足个性化需求",
      ],
      specs: {
        "型材厚度": "1.4mm-2.0mm",
        "玻璃配置": "5+12A+5中空钢化玻璃",
        "五金配件": "进口品牌五金",
        "开启方式": "推拉式",
      },
    },
  };

  const product = productDetails[id ? parseInt(id) : 1] || productDetails[1];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        <section className="py-12 bg-background">
          <div className="container mx-auto px-6">
            <div className="mb-6 text-sm text-muted-foreground">
              您现在的位置：<Link to="/" className="hover:text-foreground">首页</Link> &gt; 
              <Link to="/products" className="hover:text-foreground"> 产品中心</Link> &gt; 
              <span className="text-foreground"> {product.title}</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Product Images */}
              <div>
                <div className="aspect-[4/3] overflow-hidden rounded-lg mb-4">
                  <img 
                    src={product.images[0]} 
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {product.images.slice(1).map((img, index) => (
                    <div key={index} className="aspect-square overflow-hidden rounded-lg cursor-pointer hover:opacity-80 transition-opacity">
                      <img 
                        src={img} 
                        alt={`${product.title} ${index + 2}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Product Info */}
              <div>
                <div className="text-xs text-primary font-medium mb-2">{product.category}</div>
                <h1 className="text-4xl font-bold text-foreground mb-6">{product.title}</h1>
                
                <div className="mb-8">
                  <p className="text-muted-foreground leading-relaxed">{product.description}</p>
                </div>

                <div className="mb-8">
                  <h3 className="text-xl font-bold mb-4">产品特点</h3>
                  <ul className="space-y-2">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-primary mr-2">✓</span>
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-8">
                  <h3 className="text-xl font-bold mb-4">产品规格</h3>
                  <div className="space-y-3">
                    {Object.entries(product.specs).map(([key, value]) => (
                      <div key={key} className="flex justify-between py-2 border-b border-border">
                        <span className="text-muted-foreground">{key}</span>
                        <span className="font-medium">{String(value)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link to="/booking">
                  <Button size="lg" className="w-full md:w-auto">
                    立即预约定制 <ArrowRight className="ml-2" size={20} />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default ProductDetail;
