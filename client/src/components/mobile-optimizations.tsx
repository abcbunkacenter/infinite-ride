import { useEffect } from "react";

export function MobileOptimizations() {
  useEffect(() => {
    // Prevent zoom on input focus (iOS)
    const addViewportMeta = () => {
      const viewport = document.querySelector('meta[name=viewport]');
      if (viewport) {
        viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no');
      }
    };

    // Prevent pull-to-refresh on mobile
    const preventPullToRefresh = (e: TouchEvent) => {
      if (e.touches.length > 1) return;
      
      const touch = e.touches[0];
      const element = document.elementFromPoint(touch.clientX, touch.clientY);
      
      if (element && element.scrollTop === 0 && e.preventDefault) {
        e.preventDefault();
      }
    };

    // Add touch-friendly scroll behavior
    const addSmoothScrolling = () => {
      document.documentElement.style.webkitOverflowScrolling = 'touch';
      document.documentElement.style.overflowScrolling = 'touch';
    };

    // iOS status bar handling
    const handleIOSStatusBar = () => {
      if (window.navigator.standalone) {
        // Add padding for iPhone X+ notch
        const isIPhoneX = /iPhone/.test(navigator.userAgent) && screen.height >= 812;
        if (isIPhoneX) {
          document.documentElement.style.paddingTop = 'env(safe-area-inset-top)';
          document.documentElement.style.paddingBottom = 'env(safe-area-inset-bottom)';
        }
      }
    };

    // Prevent context menu on long press (mobile)
    const preventContextMenu = (e: Event) => {
      e.preventDefault();
    };

    addViewportMeta();
    addSmoothScrolling();
    handleIOSStatusBar();

    document.addEventListener('touchstart', preventPullToRefresh, { passive: false });
    document.addEventListener('contextmenu', preventContextMenu);

    return () => {
      document.removeEventListener('touchstart', preventPullToRefresh);
      document.removeEventListener('contextmenu', preventContextMenu);
    };
  }, []);

  return null;
}