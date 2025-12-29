import logo from "@assets/Untitled_(3)_1767008376997.png";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img src={logo} alt="Genvica Logo" className="h-8 md:h-10 object-contain" />
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Products</a>
          <a href="#" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Categories</a>
          <a href="#" className="text-sm font-medium text-foreground hover:text-primary transition-colors">About Us</a>
          <button 
            onClick={() => document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-primary text-white text-xs font-semibold px-4 py-2 rounded-full hover:bg-blue-900 transition-all"
          >
            Medicine Catalog
          </button>
        </div>
      </div>
    </nav>
  );
}
