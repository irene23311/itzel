import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function BreathingLoader({ onComplete }) {
    const [phase, setPhase] = useState('broken'); // 'broken' | 'morphing' | 'breathing'
    
    useEffect(() => {
        // Phase 1: Broken spinner (glitching) - 2 seconds
        const morphTimer = setTimeout(() => {
            setPhase('morphing');
        }, 2000);
        
        // Phase 2: Morphing transition - 2 seconds
        const breathingTimer = setTimeout(() => {
            setPhase('breathing');
            // Notify parent that loading is complete
            if (onComplete) {
                setTimeout(() => onComplete(), 500);
            }
        }, 4000);
        
        return () => {
            clearTimeout(morphTimer);
            clearTimeout(breathingTimer);
        };
    }, [onComplete]);
    
    return (
        <div className="flex flex-col items-center justify-center gap-6 w-full text-center min-h-[220px]">
            <div className="relative w-24 h-24 flex items-center justify-center">
                <AnimatePresence mode="wait">
                    {phase === 'broken' && (
                        <motion.div
                            key="broken"
                            className="absolute inset-0"
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            {/* Multiple fragmented spinner pieces */}
                            <motion.div
                                className="absolute inset-0"
                                animate={{ rotate: 360 }}
                                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                            >
                                {/* Fragment 1 - top arc */}
                                <motion.div
                                    className="absolute inset-0 border-[3px] border-transparent border-t-[#ff2a6d] rounded-full"
                                    style={{ clipPath: 'polygon(0 0, 100% 0, 100% 30%, 0 30%)' }}
                                    animate={{ 
                                        opacity: [1, 0.3, 1],
                                        rotate: [0, -10, 0]
                                    }}
                                    transition={{ duration: 0.8, repeat: Infinity }}
                                />
                                
                                {/* Fragment 2 - right arc */}
                                <motion.div
                                    className="absolute inset-0 border-[3px] border-transparent border-r-[#ff2a6d] rounded-full"
                                    style={{ clipPath: 'polygon(60% 0, 100% 0, 100% 100%, 60% 100%)' }}
                                    animate={{ 
                                        opacity: [0.4, 1, 0.4],
                                        x: [0, 2, 0]
                                    }}
                                    transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                                />
                                
                                {/* Fragment 3 - left arc */}
                                <motion.div
                                    className="absolute inset-0 border-[3px] border-transparent border-l-[#ff2a6d] rounded-full"
                                    style={{ clipPath: 'polygon(0 0, 40% 0, 40% 100%, 0 100%)' }}
                                    animate={{ 
                                        opacity: [1, 0.2, 1],
                                        x: [0, -2, 0]
                                    }}
                                    transition={{ duration: 0.9, repeat: Infinity, delay: 0.4 }}
                                />
                            </motion.div>
                            
                            {/* Glitch overlay */}
                            <motion.div
                                className="absolute inset-0 border-2 border-[#3a3835] rounded-full"
                                animate={{ 
                                    opacity: [0.1, 0.3, 0.1],
                                    scale: [1, 1.02, 1]
                                }}
                                transition={{ duration: 0.5, repeat: Infinity }}
                            />
                            
                            {/* Center text */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <motion.span 
                                    className="text-xs font-mono text-[#ff2a6d]"
                                    animate={{ 
                                        opacity: [1, 0.4, 1],
                                        textShadow: ['0 0 0px rgba(255,42,109,0)', '0 0 8px rgba(255,42,109,0.6)', '0 0 0px rgba(255,42,109,0)']
                                    }}
                                    transition={{ duration: 1, repeat: Infinity }}
                                >
                                    ERR
                                </motion.span>
                            </div>
                        </motion.div>
                    )}
                    
                    {phase === 'morphing' && (
                        <motion.div
                            key="morphing"
                            className="relative"
                            initial={{ scale: 1 }}
                            animate={{ scale: 1 }}
                        >
                            {/* Collapsing fragments into center */}
                            <motion.div
                                className="absolute inset-0 border-[3px] border-[#ff2a6d] rounded-full"
                                initial={{ opacity: 0.8 }}
                                animate={{ 
                                    scale: [1, 0.3, 0.5, 0.4],
                                    opacity: [0.8, 0.4, 0.6, 0],
                                    rotate: [0, 180, 360],
                                    borderWidth: ['3px', '6px', '2px', '0px']
                                }}
                                transition={{ duration: 2, ease: "easeInOut" }}
                            />
                            
                            {/* Growing center dot */}
                            <motion.div
                                className="absolute inset-0 flex items-center justify-center"
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ duration: 2, ease: "easeOut" }}
                            >
                                <motion.div
                                    className="w-12 h-12 rounded-full bg-[#ff2a6d]"
                                    animate={{
                                        scale: [0.5, 1.2, 0.8, 1],
                                        opacity: [0.3, 0.7, 0.5, 0.6],
                                    }}
                                    transition={{ duration: 2 }}
                                />
                            </motion.div>
                        </motion.div>
                    )}
                    
                    {phase === 'breathing' && (
                        <motion.div
                            key="breathing"
                            className="relative"
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                        >
                            <motion.div
                                className="w-12 h-12 rounded-full bg-[#ff2a6d] shadow-[0_0_30px_rgba(255,42,109,0.5)]"
                                animate={{
                                    scale: [1, 1.5, 1],
                                    opacity: [0.7, 1, 0.7],
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                            />
                            <motion.div
                                className="absolute inset-0 w-12 h-12 rounded-full border-2 border-[#ff2a6d]"
                                animate={{
                                    scale: [1, 2, 1],
                                    opacity: [0.4, 0, 0.4],
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                            />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
            
            <motion.p
                className="font-mono text-xs text-[#6b6660] tracking-wider mt-6"
                animate={{ opacity: phase === 'breathing' ? [0.5, 0.9, 0.5] : 0.8 }}
                transition={{ duration: 4, repeat: phase === 'breathing' ? Infinity : 0 }}
            >
                {phase === 'broken' && (
                    <motion.span 
                        className="text-[#ff2a6d]"
                        animate={{ 
                            opacity: [1, 0.5, 1],
                            textShadow: ['0 0 0px rgba(255,42,109,0)', '0 0 10px rgba(255,42,109,0.4)', '0 0 0px rgba(255,42,109,0)']
                        }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                    >
                        system.broken()
                    </motion.span>
                )}
                {phase === 'morphing' && (
                    <motion.span 
                        className="text-[#ff2a6d]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.7 }}
                    >
                        letting go of structure...
                    </motion.span>
                )}
                {phase === 'breathing' && (
                    <span className="text-[#3a3835]">
                        // breathe
                    </span>
                )}
            </motion.p>
        </div>
    );
}
