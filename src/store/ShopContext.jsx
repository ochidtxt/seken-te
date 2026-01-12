
import React, { createContext, useContext, useEffect, useState } from 'react';

const ShopContext = createContext();

export const useShopStore = () => {
    const context = useContext(ShopContext);
    if (!context) {
        throw new Error('useShopStore must be used within a ShopProvider');
    }
    return context;
};

// Data Produk (Pastikan nama file di folder public/images SAMA PERSIS)
const INITIAL_PRODUCTS = [
    // MOBIL
    {
        id: 1,
        title: "Toyota Avanza 1.3 G 2015",
        price: 135000000,
        category: "Mobil",
        image: "/images/mobil-1.jpg",
        location: "Jakarta Selatan",
        condition: "Bekas - 90%",
        description: "Pemakaian pribadi, pajak hidup, surat lengkap. KM 80rb ongoing. Siap luar kota.",
        sellerPhone: "6281234567890"
    },
    {
        id: 2,
        title: "Honda Jazz RS 2018",
        price: 210000000,
        category: "Mobil",
        image: "/images/mobil-2.jpg",
        location: "Bandung",
        condition: "Bekas - 95%",
        description: "Warna kuning, matic responsif, velg original, service record bengkel resmi.",
        sellerPhone: "6281234567891"
    },
    {
        id: 3,
        title: "Daihatsu Sigra R 2019",
        price: 115000000,
        category: "Mobil",
        image: "/images/mobil-3.jpg",
        location: "Depok",
        condition: "Bekas - 88%",
        description: "Cocok untuk keluarga atau online. Mesin kering, AC dingin, kaki-kaki empuk.",
        sellerPhone: "6281234567892"
    },

    // MOTOR
    {
        id: 4,
        title: "Honda Vario 150 2019",
        price: 19500000,
        category: "Motor",
        image: "/images/motor-1.jpg",
        location: "Surabaya",
        condition: "Bekas - 92%",
        description: "Motor rawatan, service rutin. Ban tebal, CVT aman tidak gredek.",
        sellerPhone: "6281234567893"
    },
    {
        id: 5,
        title: "Yamaha NMAX 155 2020",
        price: 26000000,
        category: "Motor",
        image: "/images/motor-2.jpg",
        location: "Jakarta Timur",
        condition: "Bekas - 94%",
        description: "Body mulus lecet pemakaian wajar. Pajak panjang sampai tahun depan.",
        sellerPhone: "6281234567894"
    },
    {
        id: 6,
        title: "Vespa Sprint S 150",
        price: 48000000,
        category: "Motor",
        image: "/images/motor-3.jpg",
        location: "Jakarta Selatan",
        condition: "Like New",
        description: "Jarang pakai, KM rendah. Full orisinil, kunci lengkap (biru & coklat).",
        sellerPhone: "6281234567895"
    },

    // HP
    {
        id: 7,
        title: "iPhone 11 128GB Ex iBox",
        price: 5200000,
        category: "HP",
        image: "/images/hp-1.jpg",
        location: "Tangerang",
        condition: "Bekas - 88%",
        description: "BH 88%, Face ID on, True Tone on. Kelengkapan fullset original.",
        sellerPhone: "6281234567896"
    },
    {
        id: 8,
        title: "Samsung Galaxy A54 5G",
        price: 4100000,
        category: "HP",
        image: "/images/hp-2.jpg",
        location: "Jakarta Barat",
        condition: "Baru - BNOB",
        description: "Baru buka dus, garansi resmi SEIN masih panjang. Warna Lime.",
        sellerPhone: "6281234567897"
    },
    {
        id: 9,
        title: "Xiaomi Redmi Note 12 Pro",
        price: 3300000,
        category: "HP",
        image: "/images/hp-3.jpg",
        location: "Bekasi",
        condition: "Bekas - 98%",
        description: "RAM 8/256, kamera jernih, no minus. Pemakaian apik cewek.",
        sellerPhone: "6281234567898"
    }
];

export const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
};

export const ShopProvider = ({ children }) => {
    // ---------------------------------------------------------
    // PERHATIKAN DI SINI: SAYA UBAH MENJADI 'v7'
    // ---------------------------------------------------------
    const [products, setProducts] = useState(() => {
        const saved = localStorage.getItem('glass-products-v9');
        if (!saved) {
            localStorage.setItem('glass-products-v9', JSON.stringify(INITIAL_PRODUCTS));
            return INITIAL_PRODUCTS;
        }
        return JSON.parse(saved);
    });

    const [cart, setCart] = useState(() => {
        const saved = localStorage.getItem('glass-cart-v8');
        return saved ? JSON.parse(saved) : [];
    });

    const [orderStatus, setOrderStatus] = useState(() => {
        return localStorage.getItem('glass-order-status-v8') || null;
    });

    const [selectedCategory, setSelectedCategory] = useState('Semua');

    useEffect(() => {
        localStorage.setItem('glass-products-v9', JSON.stringify(products));
    }, [products]);

    useEffect(() => {
        localStorage.setItem('glass-cart-v8', JSON.stringify(cart));
    }, [cart]);

    useEffect(() => {
        if (orderStatus) {
            localStorage.setItem('glass-order-status-v8', orderStatus);
        } else {
            localStorage.removeItem('glass-order-status-v8');
        }
    }, [orderStatus]);

    const addProduct = (product) => {
        setProducts((prev) => [...prev, { ...product, id: Date.now() }]);
    };

    const addToCart = (product) => {
        setCart((prev) => [...prev, { ...product, cartId: Date.now() }]);
    };

    const removeFromCart = (cartId) => {
        setCart((prev) => prev.filter(item => item.cartId !== cartId));
    };

    const clearCart = () => {
        setCart([]);
    };

    const placeOrder = () => {
        clearCart();
        setOrderStatus('packed');
    };

    const resetOrder = () => {
        setOrderStatus(null);
    }

    return (
        <ShopContext.Provider value={{
            products,
            cart,
            orderStatus,
            selectedCategory,
            setSelectedCategory,
            addProduct,
            addToCart,
            removeFromCart,
            clearCart,
            placeOrder,
            setOrderStatus,
            resetOrder
        }}>
            {children}
        </ShopContext.Provider>
    );
};