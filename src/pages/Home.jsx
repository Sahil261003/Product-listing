import React, { useState, useMemo } from "react";
import { products as allProducts } from "../data/products";
import Sidebar from "../components/Sidebar";
import Hero from "../components/Hero";
import SortBar from "../components/SortBar";
import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";

export default function Home() {
  const [filters, setFilters] = useState({ categories: [], colors: [], brand: null });
  const [sort, setSort] = useState("");
  const [show, setShow] = useState(12);
  const [page, setPage] = useState(1);
  const [priceRange, setPriceRange] = useState([0, 600]);

  const handleFilterChange = (type, value) => {
    setPage(1);
    setFilters(prev => {
      if (type === "category") {
        return { ...prev, categories: prev.categories.includes(value) ? prev.categories : [...prev.categories, value] };
      }
      if (type === "color") {
        return { ...prev, colors: [value] };
      }
      if (type === "brand") {
        return { ...prev, brand: value };
      }
      return prev;
    });
  };

  const filtered = useMemo(() => {
    let result = allProducts.filter(p => {
      const price = p.discountPrice ?? p.price;
      const inCategory = filters.categories.length ? filters.categories.includes(p.category) : true;
      const inColor = filters.colors.length ? p.colors.includes(filters.colors[0]) : true;
      const inBrand = filters.brand ? p.name.toLowerCase().includes(filters.brand.toLowerCase()) : true;
      const inPrice = price >= priceRange[0] && price <= priceRange[1];
      return inCategory && inColor && inBrand && inPrice;
    });

    if (sort === "price_low") result = result.sort((a,b)=> (a.discountPrice ?? a.price) - (b.discountPrice ?? b.price));
    if (sort === "price_high") result = result.sort((a,b)=> (b.discountPrice ?? b.price) - (a.discountPrice ?? a.price));
    if (sort === "popularity") result = result.sort((a,b)=> b.ratingCount - a.ratingCount);
    if (sort === "name_asc") result = result.sort((a,b)=> a.name.localeCompare(b.name));
    if (sort === "name_desc") result = result.sort((a,b)=> b.name.localeCompare(a.name));

    return result;
  }, [filters, sort, priceRange]);

  const totalItems = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / show));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice((currentPage - 1) * show, currentPage * show);

  return (
    <div>
      <Hero />
      <SortBar totalItems={filtered.length} onSortChange={setSort} onShowChange={setShow} show={show} />
      <div className="max-w-7xl mx-auto px-4 mt-6 grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-3">
          <Sidebar products={allProducts} onFilterChange={handleFilterChange} priceRange={priceRange} setPriceRange={setPriceRange} />
        </div>

        <div className="md:col-span-9">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginated.map(p => <ProductCard key={p.id} product={p} selectedColor={filters.colors[0]} />)}
          </div>

          <Pagination totalItems={filtered.length} pageSize={show} currentPage={currentPage} onPageChange={setPage} />
        </div>
      </div>
    </div>
  );
}
