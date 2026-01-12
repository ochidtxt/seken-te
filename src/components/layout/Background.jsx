import React from 'react';

const Background = ({ children }) => {
    return (
        <div className="relative min-h-screen w-full overflow-hidden bg-slate-50 dark:bg-[#0f172a] text-slate-900 dark:text-white transition-colors duration-500 selection:bg-blue-500/30">
            {/* Background Gradients - Simpler & Cleaner */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                {/* Dark Mode Gradient */}
                <div className="absolute inset-0 hidden dark:block bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-900 to-slate-900" />

                {/* Light Mode Gradient */}
                <div className="absolute inset-0 block dark:hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-100 via-slate-50 to-slate-50" />
            </div>

            {/* Content */}
            <div className="relative z-10">
                {children}
            </div>
        </div>
    );
};

export default Background;
