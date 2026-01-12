import React from 'react';
import { cn } from '../../lib/utils';

const GlassCard = ({ children, className, ...props }) => {
    return (
        <div
            className={cn(
                "backdrop-blur-xl rounded-2xl transition-all duration-300",
                // Light Mode
                "bg-white/80 border border-blue-100 shadow-sm hover:shadow-lg hover:border-blue-300",
                // Dark Mode
                "dark:bg-white/5 dark:border-white/10 dark:shadow-xl dark:hover:shadow-2xl dark:hover:bg-white/10",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
};

export default GlassCard;
