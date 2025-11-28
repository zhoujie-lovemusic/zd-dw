import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, Tag } from "lucide-react";

interface NewsDetailData {
  id: number;
  title: string;
  date: string;
  category: string;
  image: string;
  content: string[];
  tags: string[];
}

const newsDetailsData: Record<number, NewsDetailData> = {
  1: {
    id: 1,
    title: "正大门窗2024年全国营销峰会圆满举行",
    date: "2024-03-15",
    category: "公司新闻",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80",
    content: [
      "2024年3月15日，正大门窗2024年全国营销峰会在公司总部隆重举行。来自全国各地的经销商代表、行业专家以及公司管理层共计300余人齐聚一堂，共同探讨门窗行业的发展趋势和营销策略。",
      "峰会上，正大门窗董事长发表了主题演讲，深入分析了当前市场形势，并提出了2024年的发展战略。他表示，面对动荡的市场环境，正大门窗将继续坚持品质为先的理念，加大研发投入，推出更多创新产品，满足市场多样化需求。",
      "在营销策略环节，公司市场部详细介绍了2024年的营销计划，包括品牌升级、渠道拓展、数字化转型等多个方面。同时，还邀请了行业专家进行主题分享，为经销商提供了宝贵的经营建议。",
      "峰会还设置了优秀经销商表彰环节，对2023年度在销售业绩、品牌推广、服务质量等方面表现突出的经销商进行了表彰，激励更多经销商与公司共同成长。",
      "此次峰会的成功举办，不仅增强了经销商的信心，也为正大门窗2024年的发展奠定了坚实基础。正大门窗将继续秉承'品质为本，服务至上'的经营理念，与广大经销商携手共进，共创美好未来。",
    ],
    tags: ["营销峰会", "经销商大会", "品牌发展"],
  },
  2: {
    id: 2,
    title: "正大门窗荣获中国门窗行业十大品牌称号",
    date: "2024-02-28",
    category: "行业动态",
    image: "https://images.unsplash.com/photo-1551135049-8a33b5883817?w=1200&q=80",
    content: [
      "在2024年度中国门窗行业评选中，正大门窗凭借卓越的产品品质和优质服务，荣获'中国门窗行业十大品牌'荣誉称号。这是对正大门窗多年来坚持品质、创新发展的充分肯定。",
      "本次评选由中国建筑金属结构协会主办，经过专家评审、市场调研、消费者投票等多个环节，从全国数百家门窗企业中评选出十大品牌。评选标准涵盖品牌影响力、产品质量、技术创新、市场占有率、售后服务等多个维度。",
      "正大门窗自成立以来，始终坚持以质量为生命线，建立了完善的质量管理体系。公司引进国际先进生产设备，采用优质原材料，严格把控生产过程中的每一个环节，确保产品质量达到行业领先水平。",
      "在技术创新方面，正大门窗每年投入大量资金用于研发，与多所高校和科研机构建立合作关系，不断推出符合市场需求的创新产品。公司拥有多项国家专利，在行业内处于领先地位。",
      "未来，正大门窗将继续秉承'品质为本，创新发展'的理念，为消费者提供更优质的产品和服务，为推动中国门窗行业的发展贡献力量。",
    ],
    tags: ["品牌荣誉", "行业十大", "质量认证"],
  },
  3: {
    id: 3,
    title: "新品发布：智能节能系统门窗上市",
    date: "2024-02-10",
    category: "产品资讯",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&q=80",
    content: [
      "正大门窗推出全新智能节能系统门窗，该产品集智能控制、节能环保于一体，为用户带来更加舒适、便捷、环保的居住体验。",
      "该系统门窗采用航空级铝材，配备三玻两腔LOW-E玻璃，具有卓越的保温隔热性能。通过智能传感器，可以自动调节窗户开合，实现室内空气质量和温度的智能管理。",
      "在节能方面，该产品采用最新的隔热技术，热传导系数远低于国家标准，能够有效降低空调和暖气的能耗，为用户节省能源开支。经测试，使用该系统门窗后，室内能耗可降低30%以上。",
      "智能控制系统是该产品的一大亮点。用户可通过手机APP远程控制窗户的开合，设置定时开关，还可以与智能家居系统联动，实现场景化控制。同时，系统具备安全监测功能，当检测到异常情况时会立即发出警报。",
      "正大门窗技术总监表示，这款智能节能系统门窗代表了公司最新的研发成果，体现了门窗行业智能化、节能化的发展趋势。未来，公司还将持续推出更多创新产品，引领行业发展。",
    ],
    tags: ["智能门窗", "节能环保", "新品发布"],
  },
};

const NewsDetail = () => {
  const { id } = useParams();
  const newsId = parseInt(id || "1");
  const newsData = newsDetailsData[newsId] || newsDetailsData[1];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        <div className="container mx-auto px-4 py-12 max-w-4xl">
          <div className="mb-6 flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              您现在的位置：
              <Link to="/" className="hover:text-primary transition-colors">首页</Link> &gt;{" "}
              <Link to="/news" className="hover:text-primary transition-colors">新闻资讯</Link> &gt;{" "}
              <span className="text-foreground">{newsData.title}</span>
            </div>
            <Link to="/news">
              <Button variant="outline" size="sm">
                <ArrowLeft className="mr-2 h-4 w-4" />
                返回列表
              </Button>
            </Link>
          </div>

          <article className="bg-card rounded-lg shadow-sm p-8">
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-foreground mb-4">{newsData.title}</h1>
              
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>{newsData.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Tag className="h-4 w-4" />
                  <span>{newsData.category}</span>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <img 
                src={newsData.image} 
                alt={newsData.title}
                className="w-full aspect-video object-cover rounded-lg"
              />
            </div>

            <div className="prose prose-lg max-w-none">
              {newsData.content.map((paragraph, index) => (
                <p key={index} className="text-muted-foreground leading-relaxed mb-6">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-border">
              <div className="flex items-center gap-2 mb-3">
                <Tag className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">标签：</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {newsData.tags.map((tag, index) => (
                  <span 
                    key={index}
                    className="px-3 py-1 text-sm bg-secondary text-secondary-foreground rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>

          <div className="mt-8 flex justify-between">
            <Link to="/news">
              <Button variant="outline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                返回列表
              </Button>
            </Link>
            <Link to="/contact">
              <Button>
                联系我们
              </Button>
            </Link>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default NewsDetail;