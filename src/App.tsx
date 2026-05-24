import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, Download, FileText, Presentation, Video, Sparkles } from 'lucide-react';
import { getSlidesContent, Logo } from './components/Slides';
import { exportToPptx } from './lib/pptExport';
import { exportToPdf } from './lib/pdfExport';
import VideoPromoGenerator from './components/VideoPromoGenerator';

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPrinting, setIsPrinting] = useState(false);
  const [showVideoGenerator, setShowVideoGenerator] = useState(false);

  const handleDownloadPdf = useCallback(async () => {
    setIsPrinting(true);
    // Give time for the hidden print container to render
    setTimeout(async () => {
      try {
        const slides = getSlidesContent();
        await exportToPdf(slides);
      } catch (err) {
        console.error('PDF generation error:', err);
        // Fallback to window.print if jspdf fails
        window.print();
      } finally {
        setIsPrinting(false);
      }
    }, 1000);
  }, []);

  const handleDownloadPpt = useCallback(async () => {
    const slides = getSlidesContent();
    await exportToPptx(slides);
  }, []);

  const slidesContent = getSlidesContent({
    onDownloadPdf: handleDownloadPdf,
    onDownloadPpt: handleDownloadPpt
  });

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slidesContent.length);
  }, [slidesContent.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slidesContent.length) % slidesContent.length);
  }, [slidesContent.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  // The useEffect binding is no longer needed as handlers are passed directly

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const currentData = slidesContent[currentSlide];

  return (
    <div className={`min-h-screen flex flex-col overflow-hidden transition-colors duration-700 ${
      currentData.background === 'green' ? 'bg-primary' : 
      currentData.background === 'soft-green' ? 'bg-brand-bg' : 'bg-white'
    }`}>
      {/* Header / Logo bar */}
      <header className={`px-8 py-4 flex items-center justify-between border-b border-brand-bg bg-white/80 backdrop-blur-md z-40 transition-transform duration-500`}>
        <Logo className="scale-75 origin-left" />
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-4 text-xs font-bold text-gray-400 uppercase tracking-widest">
            <span>Slide {currentSlide + 1} / {slidesContent.length}</span>
          </div>
        </div>
      </header>

      {/* Main Slide Area */}
      <main className="flex-1 relative overflow-hidden">
        {isPrinting ? (
          <div className="flex flex-col">
            {slidesContent.map((slide) => (
              <div 
                key={slide.id} 
                className={`slide-content slide-hidden-for-print ${
                  slide.background === 'green' ? 'bg-primary text-white' : 
                  slide.background === 'soft-green' ? 'bg-brand-bg' : 'bg-white'
                }`}
              >
                {slide.title && (
                  <div className="mb-8">
                    <h2 className="text-5xl font-extrabold text-primary leading-tight">
                      {slide.title}
                    </h2>
                    <div className="w-24 h-1.5 bg-accent mt-4 rounded-full" />
                  </div>
                )}
                {slide.content}
              </div>
            ))}
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <div className="slide-content">
                {currentData.title && (
                  <div className="mb-8">
                    <h2 className="text-4xl md:text-5xl font-extrabold text-primary leading-tight">
                      {currentData.title}
                    </h2>
                    <div className="w-24 h-1.5 bg-accent mt-4 rounded-full" />
                  </div>
                )}
                {currentData.content}
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </main>

      {/* Navigation Controls */}
      <nav className="fixed bottom-8 right-8 flex items-center gap-4 z-50">
        <div className="flex bg-white/90 backdrop-blur shadow-lg rounded-full p-1 border border-brand-bg">
          <button 
            onClick={prevSlide}
            className="p-3 hover:bg-brand-bg rounded-full transition-colors text-primary"
            title="Previous (Left Arrow)"
          >
            <ChevronLeft size={24} />
          </button>
          <div className="flex items-center px-4 font-bold text-sm text-primary">
            {currentSlide + 1} <span className="opacity-30 mx-1">/</span> {slidesContent.length}
          </div>
          <button 
            onClick={nextSlide}
            className="p-3 hover:bg-brand-bg rounded-full transition-colors text-primary"
            title="Next (Right Arrow / Space)"
          >
            <ChevronRight size={24} />
          </button>
        </div>
        
        <div className="flex gap-2">
          <div className="relative group">
            <button
              className="p-4 bg-accent text-primary rounded-full shadow-lg hover:scale-110 active:scale-95 transition-all"
              title="Download Options"
            >
              <Download size={20} />
            </button>
            {/* Hover Menu */}
            <div className="absolute bottom-full right-0 mb-4 flex flex-col gap-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
              <button 
                onClick={handleDownloadPdf}
                className="flex items-center gap-2 px-4 py-2 bg-white text-primary rounded-lg shadow-xl font-bold whitespace-nowrap hover:bg-brand-bg"
              >
                <FileText size={16} /> Export PDF
              </button>
              <button 
                onClick={handleDownloadPpt}
                className="flex items-center gap-2 px-4 py-2 bg-white text-primary rounded-lg shadow-xl font-bold whitespace-nowrap hover:bg-brand-bg"
              >
                <Presentation size={16} /> Export PPTX
              </button>
              <button 
                onClick={() => setShowVideoGenerator(true)}
                className="flex items-center gap-2 px-4 py-2 bg-white text-primary rounded-lg shadow-xl font-bold whitespace-nowrap hover:bg-brand-bg relative overflow-hidden group/v"
              >
                <div className="absolute inset-0 bg-accent/20 translate-y-full group-hover/v:translate-y-0 transition-transform" />
                <Video size={16} className="text-secondary group-hover/v:scale-110 transition-transform" /> 
                <span className="relative">AI Video Clip</span>
                <Sparkles size={10} className="absolute -top-1 -right-1 text-accent animate-pulse" />
              </button>
            </div>
          </div>
          <button
            onClick={toggleFullscreen}
            className="p-4 bg-primary text-white rounded-full shadow-lg hover:scale-110 active:scale-95 transition-all"
            title="Toggle Fullscreen"
          >
            {isFullscreen ? <Minimize2 size={20} /> : <Maximize2 size={20} />}
          </button>
        </div>
      </nav>

      {/* Progress Bar */}
      <div className="fixed bottom-0 left-0 w-full h-1.5 bg-brand-bg z-50 progress-bar">
        <motion.div 
          className="h-full bg-accent"
          initial={false}
          animate={{ width: `${((currentSlide + 1) / slidesContent.length) * 100}%` }}
        />
      </div>

      {/* Mobile-Friendly instruction */}
      <div className="fixed bottom-8 left-8 hidden md:block opacity-30 select-none pointer-events-none fixed-hint">
        <p className="text-[10px] font-bold uppercase tracking-widest text-primary">
          Use Arrows or Space to navigate • Download button to Export PDF
        </p>
      </div>

      <AnimatePresence>
        {showVideoGenerator && (
          <VideoPromoGenerator onClose={() => setShowVideoGenerator(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
