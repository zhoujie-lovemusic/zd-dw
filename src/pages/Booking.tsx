import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const Booking = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    area: "",
    address: "",
    productType: "",
    requirements: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.name || !formData.phone) {
      toast({
        title: "请填写必填项",
        description: "姓名和联系电话为必填项",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "预约成功！",
      description: "我们的客服人员会尽快与您联系",
    });

    // Reset form
    setFormData({
      name: "",
      phone: "",
      area: "",
      address: "",
      productType: "",
      requirements: "",
    });

    // Redirect after 2 seconds
    setTimeout(() => {
      navigate("/");
    }, 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative h-[300px] flex items-center justify-center overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80')",
            }}
          >
            <div className="absolute inset-0 bg-accent/70"></div>
          </div>
          
          <div className="relative z-10 text-center">
            <h1 className="text-5xl font-bold text-primary-foreground mb-4">预约定制</h1>
            <p className="text-xl text-primary-foreground/90">Booking & Customization</p>
          </div>
        </section>

        {/* Form Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto">
              <div className="bg-card rounded-lg shadow-lg p-8">
                <h2 className="text-2xl font-bold text-center mb-8">填写预约信息</h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="name">姓名 *</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="请输入您的姓名"
                        required
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="phone">联系电话 *</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="请输入您的手机号"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="area">房屋面积</Label>
                      <Input
                        id="area"
                        name="area"
                        value={formData.area}
                        onChange={handleChange}
                        placeholder="例如：120㎡"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="productType">产品类型</Label>
                      <Input
                        id="productType"
                        name="productType"
                        value={formData.productType}
                        onChange={handleChange}
                        placeholder="例如：推拉门、平开窗"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="address">详细地址</Label>
                    <Input
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="请输入详细地址"
                    />
                  </div>

                  <div>
                    <Label htmlFor="requirements">具体需求</Label>
                    <Textarea
                      id="requirements"
                      name="requirements"
                      value={formData.requirements}
                      onChange={handleChange}
                      placeholder="请描述您的具体需求，我们将为您提供专业的解决方案"
                      rows={5}
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full">
                    提交预约
                  </Button>

                  <p className="text-sm text-muted-foreground text-center mt-4">
                    提交后，我们的客服人员会在24小时内与您联系
                  </p>
                </form>
              </div>

              {/* Contact Info */}
              <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div className="p-6">
                  <div className="text-3xl mb-2">📞</div>
                  <h3 className="font-bold mb-2">咨询热线</h3>
                  <p className="text-muted-foreground">400-888-8888</p>
                </div>
                
                <div className="p-6">
                  <div className="text-3xl mb-2">⏰</div>
                  <h3 className="font-bold mb-2">服务时间</h3>
                  <p className="text-muted-foreground">周一至周日 9:00-18:00</p>
                </div>
                
                <div className="p-6">
                  <div className="text-3xl mb-2">💬</div>
                  <h3 className="font-bold mb-2">在线咨询</h3>
                  <p className="text-muted-foreground">7×24小时在线</p>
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

export default Booking;
