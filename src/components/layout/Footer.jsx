import React, { useState } from 'react';
import GlassCard from '../ui/GlassCard';
import Button from '../ui/Button';
import { Send, Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
    const [name, setName] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name || !message) return;

        // Simulation
        alert(`Terima kasih, ${name}! Saran Anda telah kami terima:\n"${message}"`);
        setName('');
        setMessage('');
    };

    return (
        <footer className="mt-16 md:mt-20 border-t border-slate-200 dark:border-white/10 bg-white/50 dark:bg-slate-900/50 backdrop-blur-xl">
            <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-7xl py-10 md:py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                    {/* Brand & Copyright */}
                    <div className="flex flex-col justify-between">
                        <div>
                            <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-400 dark:from-blue-400 dark:to-cyan-300 bg-clip-text text-transparent mb-3 md:mb-4">
                                Seken Te.
                            </h2>
                            <p className="text-slate-600 dark:text-white/60 mb-6 max-w-sm text-sm md:text-base">
                                Platform jual beli kendaraan dan gadget terpercaya dengan pengalaman visual modern.
                            </p>
                            <div className="flex gap-3">
                                <a
                                    href="#"
                                    className="p-2.5 bg-slate-100 dark:bg-white/10 rounded-full text-slate-600 dark:text-white/70 hover:bg-blue-100 dark:hover:bg-cyan-500/20 hover:text-blue-600 dark:hover:text-cyan-300 transition-colors"
                                    aria-label="Github"
                                >
                                    <Github size={20} />
                                </a>
                                <a
                                    href="#"
                                    className="p-2.5 bg-slate-100 dark:bg-white/10 rounded-full text-slate-600 dark:text-white/70 hover:bg-blue-100 dark:hover:bg-cyan-500/20 hover:text-blue-600 dark:hover:text-cyan-300 transition-colors"
                                    aria-label="LinkedIn"
                                >
                                    <Linkedin size={20} />
                                </a>
                                <a
                                    href="#"
                                    className="p-2.5 bg-slate-100 dark:bg-white/10 rounded-full text-slate-600 dark:text-white/70 hover:bg-blue-100 dark:hover:bg-cyan-500/20 hover:text-blue-600 dark:hover:text-cyan-300 transition-colors"
                                    aria-label="Email"
                                >
                                    <Mail size={20} />
                                </a>
                            </div>
                        </div>
                        <p className="text-xs md:text-sm text-slate-400 dark:text-white/40 mt-8">
                            © 2024 Seken Te. Tugas Pemrograman Lanjut.
                        </p>
                    </div>

                    {/* Feedback Form */}
                    <GlassCard className="p-5 md:p-6">
                        <h3 className="font-bold text-base md:text-lg mb-4 text-slate-800 dark:text-white">
                            Saran untuk Developer
                        </h3>
                        <form onSubmit={handleSubmit} className="space-y-3 md:space-y-4">
                            <div>
                                <input
                                    type="text"
                                    placeholder="Nama Anda"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2.5 md:py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white transition-all placeholder:text-slate-400"
                                />
                            </div>
                            <div>
                                <textarea
                                    rows={3}
                                    placeholder="Tulis saran atau masukan..."
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    className="w-full bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2.5 md:py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white transition-all resize-none placeholder:text-slate-400"
                                />
                            </div>
                            <Button type="submit" size="sm" className="w-full gap-2">
                                <Send size={16} />
                                Kirim Saran
                            </Button>
                        </form>
                    </GlassCard>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
