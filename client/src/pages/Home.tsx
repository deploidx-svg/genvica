import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/home/Hero";
import { SearchBar } from "@/components/home/SearchBar";
import { CategoryList } from "@/components/home/CategoryList";
import { Footer } from "@/components/layout/Footer";
import { categories } from "@/data/products";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <div className="-mt-8 pb-12">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          <CategoryList categories={categories} searchQuery={searchQuery} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
