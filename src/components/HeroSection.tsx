const HeroSection = () => {
  return (
    <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-accent/60"></div>
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-left">
        <h1 className="text-6xl font-bold text-primary-foreground mb-6">
          Case.
        </h1>
        <p className="text-xl text-primary-foreground mb-2">
          在追求产品品质的道路上，我们一直走在行业前沿。
        </p>
        <p className="text-sm text-primary-foreground/80">
          In pursuit of product quality, we have always been at the forefront of the industry.
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
