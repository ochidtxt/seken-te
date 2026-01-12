import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import GlassCard from './GlassCard';
import Button from './Button';
import { ShoppingCart, MapPin, ImageOff, Check, MessageCircle } from 'lucide-react';
import { formatCurrency, useShopStore } from '../../store/ShopContext';
import { motion, AnimatePresence } from 'framer-motion';

const ProductCard = ({ product }) => {
    const { addToCart } = useShopStore();
    const [imgError, setImgError] = useState(false);
    const [isAdded, setIsAdded] = useState(false);

    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(product);

        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 1500);
    };

    const handleChat = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (product.sellerPhone) {
            const message = encodeURIComponent(`Halo, saya tertarik dengan produk ${product.title} yang dijual di Seken Te.`);
            const whatsappUrl = `https://wa.me/${product.sellerPhone}?text=${message}`;
            window.open(whatsappUrl, '_blank');
        } else {
            alert('Nomor penjual tidak tersedia.');
        }
    };

    return (
        <Link to={`/product/${product.id}`} className="block h-full">
            <GlassCard className="overflow-hidden group flex flex-col h-full bg-white dark:bg-slate-800/50 transition-all duration-300 ease-in-out hover:scale-[1.02] hover:shadow-xl hover:shadow-blue-500/20 border-transparent hover:border-blue-400/80">
                {/* Image Section */}
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-200 dark:bg-slate-900">
                    {!imgError ? (
                        <img
                            src={product.image}
                            alt={product.title}
                            onError={() => setImgError(true)}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                    ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 dark:text-slate-600 bg-slate-100 dark:bg-slate-800">
                            <ImageOff size={48} className="mb-2 opacity-50" />
                            <span className="text-xs font-semibold">No Image</span>
                        </div>
                    )}

                    {/* Category Badge */}
                    <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-white border border-white/10 shadow-lg z-10">
                        {product.category}
                    </div>

                    {/* Condition Badge */}
                    {product.condition && (
                        <div className="absolute bottom-3 left-3 bg-blue-600/90 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] uppercase font-bold text-white shadow-sm z-10">
                            {product.condition}
                        </div>
                    )}
                </div>

                {/* Content Section */}
                <div className="p-4 flex flex-col flex-grow">
                    {/* Title & Location */}
                    <div className="mb-3">
                        <h3 className="text-base md:text-lg font-bold leading-tight text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors line-clamp-2 mb-2">
                            {product.title}
                        </h3>
                        {product.location && (
                            <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-white/50">
                                <MapPin size={12} className="flex-shrink-0" />
                                <span className="truncate">{product.location}</span>
                            </div>
                        )}
                    </div>

                    {/* Description */}
                    <p className="text-slate-500 dark:text-white/60 text-sm mb-4 line-clamp-2 flex-grow">
                        {product.description}
                    </p>

                    {/* Price & Actions */}
                    <div className="mt-auto pt-3 border-t border-slate-100 dark:border-white/10">
                        {/* Price */}
                        <div className="mb-3">
                            <span className="text-lg md:text-xl font-bold text-blue-600 dark:text-cyan-300">
                                {formatCurrency(product.price)}
                            </span>
                        </div>

                        {/* Buttons */}
                        <div className="flex items-center gap-2">
                            <Button
                                onClick={handleChat}
                                size="sm"
                                variant="outline"
                                className="flex-1 border-green-500 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 dark:text-green-400 dark:border-green-400 justify-center gap-2"
                                title="Chat Penjual"
                            >
                                <MessageCircle size={16} />
                                <span className="text-xs font-semibold">Chat</span>
                            </Button>

                            <Button
                                onClick={handleAddToCart}
                                size="sm"
                                className={`flex-1 justify-center gap-2 transition-colors duration-300 ${isAdded ? 'bg-green-500 hover:bg-green-600 border-green-400 text-white' : ''}`}
                            >
                                <AnimatePresence mode="wait" initial={false}>
                                    {isAdded ? (
                                        <motion.div
                                            key="check"
                                            initial={{ scale: 0.5, opacity: 0 }}
                                            animate={{ scale: 1.2, opacity: 1 }}
                                            exit={{ scale: 0.5, opacity: 0 }}
                                            transition={{ duration: 0.2 }}
                                            className="flex items-center gap-2"
                                        >
                                            <Check size={16} />
                                            <span className="text-xs font-semibold">Added</span>
                                        </motion.div>
                                    ) : (
                                        <motion.div
                                            key="cart"
                                            initial={{ scale: 0.5, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            exit={{ scale: 0.5, opacity: 0 }}
                                            transition={{ duration: 0.2 }}
                                            className="flex items-center gap-2"
                                        >
                                            <ShoppingCart size={16} />
                                            <span className="text-xs font-semibold">Keranjang</span>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </Button>
                        </div>
                    </div>
                </div>
            </GlassCard>
        </Link>
    );
};

export default ProductCard;
