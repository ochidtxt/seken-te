import React, { useEffect, useState } from 'react';
import { useShopStore } from '../store/ShopContext';
import { useNavigate } from 'react-router-dom';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';
import { Package, Truck, CheckCircle, Home, Map } from 'lucide-react';
import { motion } from 'framer-motion';

const Tracking = () => {
    const { orderStatus, setOrderStatus, resetOrder } = useShopStore();
    const navigate = useNavigate();
    const [progress, setProgress] = useState(0);

    const steps = ['packed', 'shipped', 'on_way', 'arrived'];

    useEffect(() => {
        if (!orderStatus) return;

        let currentStepIndex = steps.indexOf(orderStatus);

        // Auto advance status for demo "Wow" factor
        const timer = setInterval(() => {
            if (currentStepIndex < steps.length - 1) {
                currentStepIndex++;
                setOrderStatus(steps[currentStepIndex]);
            }
        }, 4000);

        return () => clearInterval(timer);
    }, [orderStatus, setOrderStatus]);

    useEffect(() => {
        const idx = steps.indexOf(orderStatus);
        if (idx !== -1) {
            setProgress(((idx + 1) / steps.length) * 100);
        }
    }, [orderStatus]);


    if (!orderStatus) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <GlassCard className="max-w-md mx-auto p-10 flex flex-col items-center">
                    <Package className="text-slate-400 dark:text-white/30 mb-4" size={48} />
                    <h2 className="text-2xl font-bold mb-2 text-slate-800 dark:text-white">Tidak ada pesanan aktif</h2>
                    <p className="text-slate-500 dark:text-white/50 mb-6">Belanja dulu untuk melacak pesananmu!</p>
                    <Button onClick={() => navigate('/')}>Belanja Sekarang</Button>
                </GlassCard>
            </div>
        );
    }

    const getStepStatus = (stepName) => {
        const currentIdx = steps.indexOf(orderStatus);
        const stepIdx = steps.indexOf(stepName);
        if (currentIdx > stepIdx) return 'completed';
        if (currentIdx === stepIdx) return 'active';
        return 'pending';
    };

    return (
        <div className="container mx-auto px-4 py-12 max-w-3xl">
            <GlassCard className="p-8">
                <div className="flex justify-between items-center mb-8 border-b border-slate-200 dark:border-white/10 pb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Lacak Pesanan</h1>
                        <p className="text-slate-500 dark:text-white/50 text-sm">ID: #ORD-{Date.now().toString().slice(-6)}</p>
                    </div>
                    <div className="px-3 py-1 bg-blue-100 dark:bg-cyan-500/20 text-blue-700 dark:text-cyan-300 rounded-full text-xs font-bold uppercase border border-blue-200 dark:border-cyan-500/30">
                        {orderStatus.replace('_', ' ')}
                    </div>
                </div>

                {/* Visual Progress Map */}
                <div className="relative py-10 px-4 mb-8">
                    {/* Background Line */}
                    <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-200 dark:bg-white/10 -translate-y-1/2 rounded-full" />

                    {/* Active Progress Line */}
                    <motion.div
                        className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 -translate-y-1/2 rounded-full z-0"
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.max(5, progress - 12)}%` }}
                        transition={{ duration: 1 }}
                    />

                    <div className="relative z-10 flex justify-between">
                        <Step
                            icon={<Package size={20} />}
                            label="Dikemas"
                            status={getStepStatus('packed')}
                        />
                        <Step
                            icon={<Truck size={20} />}
                            label="Dikirim"
                            status={getStepStatus('shipped')}
                        />
                        <Step
                            icon={<Map size={20} />}
                            label="Di Jalan"
                            status={getStepStatus('on_way')}
                        />
                        <Step
                            icon={<Home size={20} />}
                            label="Sampai"
                            status={getStepStatus('arrived')}
                        />
                    </div>
                </div>

                {/* Info Card */}
                <div className="bg-slate-50 dark:bg-black/20 rounded-xl p-6 border border-slate-200 dark:border-white/5 mb-6">
                    <h3 className="font-bold mb-2 text-lg text-slate-800 dark:text-white">Estimasi Tiba</h3>
                    <p className="text-blue-600 dark:text-cyan-300 text-3xl font-bold">
                        {orderStatus === 'arrived' ? 'Sudah sampai!' : 'Hari ini, 18:00 WIB'}
                    </p>
                    <p className="text-slate-500 dark:text-white/40 text-sm mt-2">
                        Paket Anda ditangani dengan hati-hati. Layanan pengiriman terpercaya.
                    </p>
                </div>

                {orderStatus === 'arrived' && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                        <Button onClick={resetOrder} className="w-full bg-slate-200 hover:bg-slate-300 dark:bg-white/10 dark:hover:bg-white/20 text-slate-800 dark:text-white">
                            Selesai & Belanja Lagi
                        </Button>
                    </motion.div>
                )}
            </GlassCard>
        </div>
    );
};

const Step = ({ icon, label, status }) => {
    let circleClass = "bg-slate-200 border-slate-300 text-slate-400 dark:bg-slate-800 dark:border-slate-600 dark:text-slate-400";
    if (status === 'completed') circleClass = "bg-blue-500 border-blue-400 text-white dark:bg-cyan-500 dark:border-cyan-400 dark:text-black";
    if (status === 'active') circleClass = "bg-white border-blue-500 text-blue-500 dark:bg-slate-900 dark:border-cyan-400 dark:text-cyan-400 shadow-[0_0_15px_rgba(59,130,246,0.5)] dark:shadow-[0_0_15px_rgba(34,211,238,0.5)]";

    return (
        <div className="flex flex-col items-center gap-3">
            <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-500 z-10 relative ${circleClass}`}>
                {status === 'completed' ? <CheckCircle size={20} /> : icon}
                {status === 'active' && (
                    <div className="absolute inset-0 rounded-full animate-ping bg-blue-400/30 dark:bg-cyan-400/30" />
                )}
            </div>
            <span className={`text-xs font-bold uppercase transition-colors duration-300 ${status === 'pending' ? 'text-slate-300 dark:text-white/30' : 'text-slate-600 dark:text-white'}`}>
                {label}
            </span>
        </div>
    );
}

export default Tracking;
