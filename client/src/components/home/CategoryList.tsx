import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Category, Product } from "../../data/products";
import { Icons } from "../ui/icons";
import { cn } from "@/lib/utils";

interface CategoryListProps {
  categories: Category[];
  searchQuery: string;
}

export function CategoryList({ categories, searchQuery }: CategoryListProps) {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  // Filter categories and products based on search
  const filteredCategories = categories.map(cat => {
    const matchesCategory = cat.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchingProducts = cat.products.filter(p => 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.dosageForm.toLowerCase().includes(searchQuery.toLowerCase())
    );
    
    // If search is empty, return all products. 
    // If search matches category, return all products.
    // If search matches specific products, return only those.
    // If search matches nothing in this category, return empty products (unless category matched).
    
    if (!searchQuery) return cat;

    if (matchesCategory) return cat;

    return {
      ...cat,
      products: matchingProducts
    };
  }).filter(cat => cat.products.length > 0 || cat.title.toLowerCase().includes(searchQuery.toLowerCase()));

  // Auto-expand if searching and found matches
  if (searchQuery && filteredCategories.length > 0 && expandedCategory === null) {
    // Optional: could expand all, or just the first one. Let's keep manual control unless very few results.
  }

  const toggleCategory = (id: string) => {
    setExpandedCategory(expandedCategory === id ? null : id);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 pb-24" id="catalog">
      <div className="grid gap-6">
        {filteredCategories.map((category) => {
          const IconComponent = (Icons as any)[category.icon] || Icons.Pill;
          const isExpanded = expandedCategory === category.id || (searchQuery.length > 0 && category.products.length > 0);

          return (
            <div 
              key={category.id} 
              className="bg-white rounded-xl shadow-xs border border-border overflow-hidden transition-shadow hover:shadow-md"
            >
              <button
                onClick={() => toggleCategory(category.id)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-hidden"
              >
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "p-3 rounded-lg bg-blue-50 text-primary transition-colors",
                    isExpanded && "bg-primary text-white"
                  )}>
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">{category.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {category.products.length} Products Available
                    </p>
                  </div>
                </div>
                <div className="text-muted-foreground">
                  {isExpanded ? <Icons.ChevronUp className="h-5 w-5" /> : <Icons.ChevronDown className="h-5 w-5" />}
                </div>
              </button>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="p-6 pt-0 border-t border-border/50 bg-slate-50/50">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-6">
                        {category.products.map((product) => (
                          <ProductCard key={product.id} product={product} />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}

        {filteredCategories.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No medicines found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="group bg-white rounded-lg p-5 border border-border shadow-2xs hover:shadow-lg transition-all duration-300 relative overflow-hidden"
    >
      {/* Gradient Accent Line */}
      <div className="absolute top-0 left-0 w-1 h-full bg-gradient-brand opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <div className="pl-2 group-hover:pl-3 transition-all duration-300">
        <div className="flex justify-between items-start mb-2">
          <h4 className="font-bold text-lg text-primary group-hover:text-blue-700 transition-colors">
            {product.name}
          </h4>
        </div>
        
        <div className="inline-block px-2 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-md mb-3">
          {product.dosageForm}
        </div>
        
        <p className="text-sm text-muted-foreground leading-relaxed">
          {product.description}
        </p>
      </div>
    </motion.div>
  );
}
