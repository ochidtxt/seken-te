import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Car, ShoppingBag, PlusCircle, Package, Sun, Moon, Menu, X } from 'lucide-react';
import { useShopStore } from '../../store/ShopContext';
import { useTheme } from '../../hooks/useTheme';
import { cn } from '../../lib/utils';
import Button from '../ui/Button';
import { AnimatePresence, motion } from 'framer-motion';

const Navbar = () => {
    const { cart, selectedCategory, setSelectedCategory } = useShopStore();
    const location = useLocation();
    const navigate = useNavigate();
    const { theme, toggleTheme } = useTheme();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const navItems = [
        { path: '/', label: 'Beranda', icon: <Car size={20} /> },
        { path: '/add', label: 'Jual', icon: <PlusCircle size={20} /> },
        { path: '/tracking', label: 'Lacak', icon: <Package size={20} /> },
    ];

    const categories = ['Semua', 'Mobil', 'Motor', 'HP'];

    const handleCategoryClick = (cat) => {
        setSelectedCategory(cat);
        setMobileMenuOpen(false);

        if (location.pathname !== '/') {
            navigate('/');
        }

        setTimeout(() => {
            const element = document.getElementById('products-section');
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }, 100);
    };

    const handleNavClick = () => {
        setMobileMenuOpen(false);
    };

    return (
        <nav className="sticky top-0 md:top-4 z-50 md:mx-4 md:max-w-7xl md:left-1/2 md:-translate-x-1/2">
            {/* Main Navbar */}
            <div className="backdrop-blur-xl bg-white/90 dark:bg-slate-900/90 md:bg-white/80 md:dark:bg-white/5 border-b md:border border-slate-200/50 dark:border-white/10 md:rounded-2xl px-4 md:px-6 py-3 md:py-4 flex items-center justify-between shadow-sm dark:shadow-2xl transition-all duration-300">
                {/* Logo */}
                <Link
                    to="/"
                    onClick={handleNavClick}
                    className="text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-400 dark:from-blue-400 dark:to-cyan-300 bg-clip-text text-transparent"
                >
                    Seken Te.
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex items-center gap-1">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={cn(
                                "flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200",
                                location.pathname === item.path
                                    ? "bg-blue-100 text-blue-700 dark:bg-white/20 dark:text-white shadow-sm"
                                    : "text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10"
                            )}
                        >
                            {item.icon}
                            <span className="font-medium">{item.label}</span>
                        </Link>
                    ))}
                </div>

                {/* Desktop Categories */}
                <div className="hidden lg:flex items-center gap-1 px-4 border-l border-slate-200 dark:border-white/10">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => handleCategoryClick(cat)}
                            className={cn(
                                "px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200",
                                selectedCategory === cat
                                    ? "bg-blue-600 text-white shadow-md dark:shadow-blue-500/20"
                                    : "text-slate-500 hover:text-blue-600 dark:text-white/50 dark:hover:text-white hover:bg-blue-50 dark:hover:bg-white/5"
                            )}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Right Actions */}
                <div className="flex items-center gap-2">
                    {/* Cart Button */}
                    <Link
                        to="/cart"
                        onClick={handleNavClick}
                        className={cn(
                            "relative p-2.5 md:p-3 rounded-xl transition-all",
                            location.pathname === '/cart'
                                ? "bg-blue-100 text-blue-700 dark:bg-cyan-500/20 dark:text-cyan-300 border border-blue-200 dark:border-cyan-500/30"
                                : "text-slate-600 dark:text-white/70 hover:bg-slate-100 dark:hover:bg-white/10"
                        )}
                    >
                        <ShoppingBag size={20} />
                        {cart.length > 0 && (
                            <span className="absolute -top-1 -right-1 bg-blue-600 dark:bg-cyan-500 text-white text-[10px] md:text-xs font-bold w-4 h-4 md:w-5 md:h-5 flex items-center justify-center rounded-full shadow-lg">
                                {cart.length}
                            </span>
                        )}
                    </Link>

                    {/* Theme Toggle */}
                    <button
                        onClick={toggleTheme}
                        className="p-2.5 md:p-3 rounded-xl text-slate-600 dark:text-white/70 hover:bg-slate-100 dark:hover:bg-white/10 transition-all"
                        aria-label="Toggle theme"
                    >
                        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                    </button>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="lg:hidden p-2.5 rounded-xl text-slate-600 dark:text-white/70 hover:bg-slate-100 dark:hover:bg-white/10 transition-all"
                        aria-label="Toggle menu"
                    >
                        {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="lg:hidden overflow-hidden"
                    >
                        <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-b border-slate-200 dark:border-white/10 shadow-lg">
                            {/* Mobile Navigation Links */}
                            <div className="px-4 py-3 space-y-1">
                                {navItems.map((item) => (
                                    <Link
                                        key={item.path}
                                        to={item.path}
                                        onClick={handleNavClick}
                                        className={cn(
                                            "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
                                            location.pathname === item.path
                                                ? "bg-blue-100 text-blue-700 dark:bg-white/20 dark:text-white shadow-sm"
                                                : "text-slate-600 dark:text-white/60 hover:bg-slate-100 dark:hover:bg-white/10"
                                        )}
                                    >
                                        {item.icon}
                                        <span className="font-medium">{item.label}</span>
                                    </Link>
                                ))}
                            </div>

                            {/* Mobile Categories */}
                            <div className="px-4 py-3 border-t border-slate-200 dark:border-white/10">
                                <p className="text-xs font-semibold text-slate-500 dark:text-white/50 uppercase tracking-wider mb-2">
                                    Kategori
                                </p>
                                <div className="grid grid-cols-2 gap-2">
                                    {categories.map((cat) => (
                                        <button
                                            key={cat}
                                            onClick={() => handleCategoryClick(cat)}
                                            className={cn(
                                                "px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200",
                                                selectedCategory === cat
                                                    ? "bg-blue-600 text-white shadow-md"
                                                    : "bg-slate-100 text-slate-600 dark:bg-white/5 dark:text-white/70 hover:bg-blue-50 dark:hover:bg-white/10"
                                            )}
                                        >
                                            {cat}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
