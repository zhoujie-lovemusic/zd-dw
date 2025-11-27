import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-accent/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
              正
            </div>
            <span className="text-xl font-bold text-foreground">正大门窗</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-sm text-foreground/80 hover:text-foreground transition-colors">
              首页
            </Link>
            <Link to="/about" className="text-sm text-foreground/80 hover:text-foreground transition-colors">
              关于我们
            </Link>
            <Link to="/products" className="text-sm text-foreground/80 hover:text-foreground transition-colors">
              产品中心
            </Link>
            <Link to="/cases" className="text-sm text-foreground/80 hover:text-foreground transition-colors">
              工程案例
            </Link>
            <Link to="/news" className="text-sm text-foreground/80 hover:text-foreground transition-colors">
              新闻资讯
            </Link>
            <Link to="/contact" className="text-sm text-foreground/80 hover:text-foreground transition-colors">
              联系我们
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
