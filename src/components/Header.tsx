import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 滚动时收起header，悬停时背景变白但不收起
  const headerHeight = isScrolled ? "h-16" : "h-20";
  const bgColor = isScrolled || isHovered ? "bg-white shadow-md" : "bg-transparent";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 ${bgColor} backdrop-blur-sm border-b ${isScrolled || isHovered ? "border-gray-200" : "border-transparent"} transition-all duration-300 ease-in-out`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="container mx-auto px-6">
        <div className={`flex items-center justify-between ${headerHeight} transition-all duration-300 ease-in-out`}>
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg transition-all duration-300">
              ZD
            </div>
            <span className="text-xl font-bold text-foreground">正大门窗</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className="text-sm text-foreground/80 hover:text-foreground transition-colors"
            >
              首页
            </Link>
            <Link
              to="/about"
              className="text-sm text-foreground/80 hover:text-foreground transition-colors"
            >
              关于我们
            </Link>
            <Link
              to="/products"
              className="text-sm text-foreground/80 hover:text-foreground transition-colors"
            >
              产品中心
            </Link>
            <Link
              to="/cases"
              className="text-sm text-foreground/80 hover:text-foreground transition-colors"
            >
              工程案例
            </Link>
            <Link
              to="/news"
              className="text-sm text-foreground/80 hover:text-foreground transition-colors"
            >
              新闻资讯
            </Link>
            <Link
              to="/contact"
              className="text-sm text-foreground/80 hover:text-foreground transition-colors"
            >
              联系我们
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
