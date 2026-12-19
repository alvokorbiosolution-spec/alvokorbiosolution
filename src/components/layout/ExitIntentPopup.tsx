'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ExitIntentPopupProps {
  title?: string;
  subtitle?: string;
  offerText?: string;
  ctaText?: string;
  dismissText?: string;
}

export default function ExitIntentPopup({
  dismissText = 'No Thanks',
}: ExitIntentPopupProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);


  // Initial check for session storage - runs once on mount
  useEffect(() => {
    const dismissed = sessionStorage.getItem('exitPopupDismissed');
    if (!dismissed) {
      setShouldRender(true);
    }
  }, []);

  // Exit intent detection - only after 30s on page + mouse leaves top
  useEffect(() => {
    if (!shouldRender) return;

    let timeElapsed = false;
    const timer = setTimeout(() => { timeElapsed = true; }, 30000);

    const handleMouseMove = (e: MouseEvent) => {
      if (timeElapsed && e.clientY <= 50) {
        setIsVisible(true);
      }
    };

    const handleTouchEnd = () => {
      // Mobile back-swipe detection fallback
      if (timeElapsed) {
        setIsVisible(true);
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('touchend', handleTouchEnd);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, [shouldRender]);

  const handleDismiss = () => {
    setIsVisible(false);
    setShouldRender(false);
    sessionStorage.setItem('exitPopupDismissed', 'true');
  };

  // Don't render if not allowed or not visible
  if (!shouldRender || !isVisible) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={handleDismiss}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 p-6 animate-fade-in-up">
        {/* Close button */}
        <button 
          onClick={handleDismiss}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-xl font-medium text-center mb-4">Explore our product catalog</h3>
        <Button asChild className="w-full"><a href="/Alvokorbiosolution-Product-Catalogue-2026.pdf" download onClick={handleDismiss}>Download catalog (PDF)</a></Button>
            <button onClick={handleDismiss} className="w-full mt-4 text-sm text-gray-500 hover:text-gray-700 text-center">
              {dismissText}
            </button>
      </div>
    </div>
  );
}