import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import GlitchText from './GlitchText';
import BreathingLoader from './BreathingLoader';
import OffKilterSection from './OffKilterSection';
import ScaffoldingSection from './ScaffoldingSection';
import HiddenMessage from './HiddenMessage';

export default function Home() {
    const [loadingComplete, setLoadingComplete] = useState(false);
    const [showContent, setShowContent] = useState(false);
    
    const handleLoadingComplete = () => {
        setLoadingComplete(true);
        // Show content 800ms after loader completes
        setTimeout(() => setShowContent(true), 800);
    };
    
    return (
        <div className="min-h-screen bg-[#eae8e4] text-[#2a2825] overflow-x-hidden">
            {/* Dirty paper texture overlay */}
            <div 
                className="fixed inset-0 pointer-events-none opacity-[0.08] z-50 mix-blend-multiply"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E")`,
                }}
            />
            {/* Stains and imperfections */}
            <div className="fixed inset-0 pointer-events-none opacity-[0.02] z-40">
                <div className="absolute top-[20%] left-[15%] w-32 h-32 rounded-full bg-[#6b6660] blur-3xl" />
                <div className="absolute top-[60%] right-[25%] w-24 h-24 rounded-full bg-[#4a4540] blur-2xl" />
                <div className="absolute bottom-[30%] left-[40%] w-40 h-40 rounded-full bg-[#3a3835] blur-3xl" />
            </div>
            
            {/* Hero Section */}
            <motion.section 
                className="min-h-screen flex items-center justify-center px-6 relative"
                initial={{ opacity: 1 }}
                animate={{ opacity: 1 }}
            >
                {/* Ominous neon pink glows */}
                <motion.div
                    className="absolute top-1/4 left-[10%] w-64 h-64 rounded-full bg-[#ff2a6d] opacity-[0.03] blur-3xl"
                    animate={{ 
                        y: [0, -30, 0],
                        scale: [1, 1.2, 1],
                        opacity: [0.03, 0.05, 0.03],
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                    className="absolute bottom-1/4 right-[15%] w-80 h-80 rounded-full bg-[#ff2a6d] opacity-[0.02] blur-3xl"
                    animate={{ 
                        y: [0, 40, 0],
                        scale: [1, 0.8, 1],
                        opacity: [0.02, 0.04, 0.02],
                    }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                />
                
                <div className="w-full max-w-4xl flex flex-col items-center gap-14 text-center">
                    {/* Main heading */}
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: showContent ? 1 : 0 }}
                        transition={{ duration: 1, delay: 0.2 }}
                    >
                        <motion.p
                            className="font-mono text-xs text-[#ff2a6d] tracking-[0.4em] uppercase mb-6"
                            style={{ textShadow: '0 0 10px rgba(255,42,109,0.3)' }}
                        >
                            <GlitchText intensity="low">ERROR 404</GlitchText>
                        </motion.p>
                        
                        <motion.h1
                            className="text-5xl sm:text-7xl md:text-9xl font-extralight tracking-tight mb-8 relative"
                            style={{ transform: 'rotate(-0.5deg)' }}
                        >
                            <GlitchText intensity="high" className="relative">
                                <span className="text-[#2a2825]">404</span>
                                <span className="text-[#2a2825] ml-3 sm:ml-6 opacity-40">Sanctuary</span>
                            </GlitchText>
                        </motion.h1>
                        
                        <div className="max-w-lg mx-auto">
                            <p className="text-base sm:text-lg text-[#4a4540] font-light leading-relaxed mb-3"
                               style={{ transform: 'rotate(0.2deg)' }}>
                                <HiddenMessage message="perfectionism is exhausting">
                                    <span className="cursor-default border-b border-dashed border-transparent hover:border-[#ff2a6d] transition-colors">
                                        A refuge for broken things.
                                    </span>
                                </HiddenMessage>
                            </p>
                            <p className="text-sm text-[#6b6660] italic opacity-70"
                               style={{ transform: 'rotate(-0.3deg)' }}>
                                failure is the feature, not the bug.
                            </p>
                        </div>
                    </motion.div>
                    
                    {/* Breathing loader */}
                    <div className="w-full flex justify-center">
                        <BreathingLoader onComplete={handleLoadingComplete} />
                    </div>
                </div>
                
                {/* Scroll indicator */}
                <motion.div
                    className="absolute bottom-12 left-1/2 -translate-x-1/2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: showContent ? 0.5 : 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                >
                    <motion.div
                        className="w-px h-14 bg-gradient-to-b from-transparent via-[#ff2a6d] to-transparent"
                        animate={{ 
                            opacity: [0.3, 0.7, 0.3],
                            scaleY: [1, 1.2, 1]
                        }}
                        transition={{ duration: 3, repeat: Infinity }}
                    />
                    <p className="font-mono text-[9px] text-[#6b6660] mt-2 tracking-widest opacity-60">
                        descend deeper
                    </p>
                </motion.div>
            </motion.section>
            
            {/* Rest of content - hidden until loading completes */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: showContent ? 1 : 0 }}
                transition={{ duration: 1.5 }}
            >
                {/* Divider */}
                <div className="max-w-md mx-auto px-6">
                    <motion.div 
                        className="h-[2px] bg-gradient-to-r from-transparent via-[#ff2a6d] to-transparent opacity-20"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5 }}
                        style={{ transform: 'rotate(-0.2deg)' }}
                    />
                </div>
                
                {/* Off-kilter UI Section */}
                <OffKilterSection />
                
                {/* Another subtle divider */}
                <div className="max-w-md mx-auto px-6">
                    <motion.div 
                        className="h-[2px] bg-gradient-to-r from-transparent via-[#ff2a6d] to-transparent opacity-20"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5 }}
                        style={{ transform: 'rotate(0.3deg)' }}
                    />
                </div>
                
                {/* Scaffolding Section */}
                <ScaffoldingSection />
                
                {/* Footer */}
                <footer className="py-20 px-6 text-center border-t-2 border-[#4a4540] border-dashed"
                        style={{ borderTopStyle: 'dashed', borderTopWidth: '1px' }}>
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                    >
                        <HiddenMessage message="there's beauty in decay">
                            <p className="font-mono text-xs text-[#6b6660] tracking-wider mb-4">
                                <GlitchText intensity="low">
                                    // end of transmission
                                </GlitchText>
                            </p>
                        </HiddenMessage>
                        
                        <p className="text-sm text-[#4a4540] italic mb-6 opacity-60">
                            This site is intentionally incomplete.
                        </p>
                        
                        <div className="flex justify-center gap-3 text-[9px] font-mono text-[#6b6660] opacity-40">
                            <GlitchText>ERR_404</GlitchText>
                            <span className="text-[#ff2a6d]">⚠</span>
                            <span>DEPRECATED</span>
                            <span className="text-[#ff2a6d]">⚠</span>
                            <GlitchText>NULL</GlitchText>
                        </div>
                    </motion.div>
                </footer>
            </motion.div>
        </div>
    );
}
