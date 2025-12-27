import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function DriftingButton({ children, className = "", driftAmount = 8 }) {
    const [drift, setDrift] = useState({ x: 0, y: 0 });
    const [hasEvaded, setHasEvaded] = useState(false);
    
    const handleHover = () => {
        const newX = (Math.random() - 0.5) * driftAmount * 2;
        const newY = (Math.random() - 0.5) * driftAmount * 2;
        setDrift({ x: newX, y: newY });
        
        if (!hasEvaded && Math.random() > 0.5) {
            setHasEvaded(true);
        }
    };
    
    return (
        <motion.button
            className={`relative px-6 py-3 bg-transparent border border-[#4a4540] text-[#3a3835] 
                       font-mono text-sm tracking-wide transition-colors
                       hover:border-[#ff2a6d] hover:text-[#ff2a6d] hover:shadow-[0_0_10px_rgba(255,42,109,0.2)]
                       ${className}`}
            style={{ 
                borderRadius: '2px',
                transform: 'rotate(-0.3deg)'
            }}
            animate={{ x: drift.x, y: drift.y }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            onMouseEnter={handleHover}
            onMouseLeave={() => setDrift({ x: 0, y: 0 })}
            whileTap={{ scale: 0.98 }}
        >
            {children}
            {hasEvaded && (
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-[#ff2a6d] opacity-70 whitespace-nowrap">
                    (it doesn't want to be clicked)
                </span>
            )}
        </motion.button>
    );
}