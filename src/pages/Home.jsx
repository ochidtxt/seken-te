import React from 'react';
import { useShopStore } from '../store/ShopContext';
import ProductCard from '../components/ui/ProductCard';
import { Tag } from 'lucide-react';

const Home = () => {
    const { products, selectedCategory } = useShopStore();

    const filteredProducts = selectedCategory === 'Semua'
        ? products
        : products.filter(p => p.category === selectedCategory);

    return (
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl py-6 md:py-8 pb-20 md:pb-24">
            {/* Header - Centered & Spaced */}
            <div className="flex flex-col items-center justify-center text-center mb-12 md:mb-16 lg:mb-20 mt-4 md:mt-8 lg:mt-10 px-4">
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold mb-4 md:mb-6 text-slate-800 dark:text-white font-heading tracking-tight leading-tight">
                    Upgrade Gaya, <br />
                    <span className="text-blue-600 dark:text-blue-500">Hemat Biaya.</span>
                </h1>
                <p className="text-base md:text-lg lg:text-xl text-slate-600 dark:text-white/60 max-w-2xl mx-auto leading-relaxed">
                    Pusat jual beli mobil, motor, dan gadget bekas berkualitas.<br className="hidden md:inline" />
                    Transaksi aman, harga masuk akal.
                </p>
            </div>

            {/* Grid Section with ID for Scroll */}
            <div id="products-section" className="scroll-mt-24">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-6 md:mb-8 pb-4 border-b border-slate-200 dark:border-white/10">
                    <h2 className="text-xl md:text-2xl font-bold text-slate-800 dark:text-white">
                        {selectedCategory === 'Semua' ? 'Rekomendasi Pilihan' : `Kategori: ${selectedCategory}`}
                    </h2>
                    <span className="text-sm text-slate-500 dark:text-white/50 font-medium">
                        {filteredProducts.length} produk tersedia
                    </span>
                </div>

                {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                        {filteredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16 md:py-20 text-slate-400 dark:text-white/40 bg-slate-50 dark:bg-white/5 rounded-2xl md:rounded-3xl">
                        <Tag size={48} className="mx-auto mb-4 opacity-50" />
                        <p className="text-lg font-medium">Tidak ada barang di kategori ini.</p>
                        <p className="text-sm mt-2">Coba pilih kategori lain di menu atas.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;
