import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

interface CaseDetailData {
  id: number;
  title: string;
  category: string;
  categoryName: string;
  location: string;
  area: string;
  style: string;
  images: string[];
  description: string;
}

const caseDetailsData: Record<number, CaseDetailData> = {
  1: {
    id: 1,
    title: "湘银星城",
    category: "residential",
    categoryName: "住宅",
    location: "长沙市",
    area: "150㎡",
    style: "现代简约",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80",
    ],
    description: "该项目位于长沙核心区域，采用高端断桥铝门窗系统，配备三玻两腔LOW-E玻璃，实现卓越的隔音隔热性能。整体设计简约大气，完美融入现代家居风格，为业主打造舒适宜居的生活空间。",
  },
  2: {
    id: 2,
    title: "海景别墅",
    category: "villa",
    categoryName: "别墅",
    location: "三亚市",
    area: "380㎡",
    style: "现代奢华",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1200&q=80",
    ],
    description: "海景别墅项目采用超大落地窗设计，视野开阔，尽享无敌海景。门窗系统选用顶级材料，具备优异的抗风压、气密性和水密性能，完美应对海边恶劣环境，确保居住安全舒适。",
  },
  3: {
    id: 3,
    title: "中海金玺",
    category: "residential",
    categoryName: "住宅",
    location: "上海市",
    area: "200㎡",
    style: "轻奢风格",
    images: [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80",
    ],
    description: "位于上海高端住宅区，采用智能门窗系统，支持远程控制和自动感应。整体设计融合现代科技与轻奢美学，为都市精英打造高品质生活空间。",
  },
};

const CaseDetail = () => {
  const { id } = useParams();
  const caseId = parseInt(id || "1");
  const caseData = caseDetailsData[caseId] || caseDetailsData[1];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        <div className="container mx-auto px-4 py-12 max-w-6xl">
          <div className="mb-6 flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              您现在的位置：
              <Link to="/" className="hover:text-primary transition-colors">首页</Link> &gt;{" "}
              <Link to="/cases" className="hover:text-primary transition-colors">工程案例</Link> &gt;{" "}
              <span className="text-foreground">{caseData.title}</span>
            </div>
            <Link to="/cases">
              <Button variant="outline" size="sm">
                <ArrowLeft className="mr-2 h-4 w-4" />
                返回列表
              </Button>
            </Link>
          </div>

          <div className="bg-card rounded-lg shadow-sm p-8">
            <h1 className="text-3xl font-bold text-foreground mb-6">{caseData.title}</h1>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 pb-8 border-b border-border">
              <div>
                <span className="text-sm text-muted-foreground block mb-1">项目类型</span>
                <span className="text-base font-medium text-foreground">{caseData.categoryName}</span>
              </div>
              <div>
                <span className="text-sm text-muted-foreground block mb-1">项目位置</span>
                <span className="text-base font-medium text-foreground">{caseData.location}</span>
              </div>
              <div>
                <span className="text-sm text-muted-foreground block mb-1">项目面积</span>
                <span className="text-base font-medium text-foreground">{caseData.area}</span>
              </div>
              <div>
                <span className="text-sm text-muted-foreground block mb-1">装修风格</span>
                <span className="text-base font-medium text-foreground">{caseData.style}</span>
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-xl font-semibold text-foreground mb-4">项目介绍</h2>
              <p className="text-muted-foreground leading-relaxed">{caseData.description}</p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4">项目图片</h2>
              <div className="grid grid-cols-1 gap-6">
                {caseData.images.map((image, index) => (
                  <div key={index} className="aspect-video overflow-hidden rounded-lg">
                    <img 
                      src={image} 
                      alt={`${caseData.title} - ${index + 1}`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-border text-center">
              <Link to="/booking">
                <Button size="lg" className="px-12">
                  预约定制
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default CaseDetail;