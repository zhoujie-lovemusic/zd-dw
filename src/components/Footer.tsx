const Footer = () => {
  return (
    <footer className="bg-accent text-accent-foreground py-12 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="w-10 h-10 bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
            ZD
          </div>
          <span className="text-xl font-bold">正大门窗</span>
        </div>
        <div className="text-center text-sm text-muted-foreground space-y-2">
          <p>在追求产品品质的道路上，我们一直走在行业前沿</p>
          <p className="text-xs">© 2024 正大门窗. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
