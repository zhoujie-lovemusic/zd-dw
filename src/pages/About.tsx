import Header from "@/components/Header";
import Footer from "@/components/Footer";

const About = () => {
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
            <h1 className="text-5xl font-bold text-primary-foreground mb-4">关于我们</h1>
            <p className="text-xl text-primary-foreground/90">About Zhengda</p>
          </div>
        </section>

        {/* Company Introduction */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-12">企业简介</h2>
              
              <div className="prose prose-lg max-w-none text-muted-foreground">
                <p className="mb-6">
                  正大门窗致力于为客户提供高品质的门窗产品和专业的全屋门窗解决方案。我们坚持以"做更好的门窗，守护我们的家园和家人"为使命，不断创新，追求卓越。
                </p>
                <p className="mb-6">
                  公司拥有先进的生产设备和专业的技术团队，采用优质的原材料和严格的品质管控体系，确保每一扇门窗都达到行业领先水平。我们的产品不仅注重美观设计，更注重节能环保和使用安全。
                </p>
                <p>
                  正大门窗秉承"品质第一、客户至上"的服务理念，为每一位客户提供从设计咨询、产品定制到安装售后的全方位服务。我们的目标是让每个家庭都能享受到舒适、安全、美观的居住环境。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl font-bold text-center mb-12">核心优势</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center p-6 bg-background rounded-lg">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-4xl">🏆</span>
                </div>
                <h3 className="text-xl font-bold mb-2">品质保证</h3>
                <p className="text-muted-foreground">严格的质量管控体系，确保产品品质</p>
              </div>
              
              <div className="text-center p-6 bg-background rounded-lg">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-4xl">🎨</span>
                </div>
                <h3 className="text-xl font-bold mb-2">个性定制</h3>
                <p className="text-muted-foreground">根据需求量身定制，满足个性化要求</p>
              </div>
              
              <div className="text-center p-6 bg-background rounded-lg">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-4xl">🔧</span>
                </div>
                <h3 className="text-xl font-bold mb-2">专业团队</h3>
                <p className="text-muted-foreground">经验丰富的专业团队，提供优质服务</p>
              </div>
              
              <div className="text-center p-6 bg-background rounded-lg">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-4xl">💚</span>
                </div>
                <h3 className="text-xl font-bold mb-2">节能环保</h3>
                <p className="text-muted-foreground">采用环保材料，节能降耗，绿色健康</p>
              </div>
            </div>
          </div>
        </section>

        {/* Company Culture */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-8">企业文化</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-primary mb-4">使命</h3>
                  <p className="text-muted-foreground">做更好的门窗，守护我们的家园和家人</p>
                </div>
                
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-primary mb-4">愿景</h3>
                  <p className="text-muted-foreground">成为中国高端门窗行业的领导品牌</p>
                </div>
                
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-primary mb-4">价值观</h3>
                  <p className="text-muted-foreground">品质第一、客户至上、持续创新</p>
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

export default About;
