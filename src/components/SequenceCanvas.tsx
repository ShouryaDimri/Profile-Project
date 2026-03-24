'use client';

import React, { useEffect, useRef, useState } from 'react';

const FRAME_COUNT = 720;

export default function SequenceCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loadingProgress, setLoadingProgress] = useState(0);

  useEffect(() => {
    // Preload all 240 images
    const loadImages = () => {
      const loadedImages: HTMLImageElement[] = [];
      let loadedCount = 0;

      for (let i = 1; i <= FRAME_COUNT; i++) {
        const img = new window.Image();
        const paddedIndex = i.toString().padStart(3, '0');
        img.src = `/frames/ezgif-frame-${paddedIndex}.jpg`;
        
        img.onload = () => {
          loadedImages[i - 1] = img;
          loadedCount += 1;
          setLoadingProgress(Math.round((loadedCount / FRAME_COUNT) * 100));
          if (loadedCount === FRAME_COUNT) {
            setImages(loadedImages);
          }
        };
      }
    };

    loadImages();
  }, []);

  useEffect(() => {
    if (images.length === 0 || !canvasRef.current || loadingProgress < 100) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const render = () => {
      const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollHeight > 0 ? scrollTop / scrollHeight : 0;
      
      const frameIndex = Math.min(
        FRAME_COUNT - 1,
        Math.floor(progress * FRAME_COUNT)
      );
      
      const img = images[frameIndex];
      
      if (img && img.complete) {
        // Preserve original quality: Do not stretch/upscale the image beyond its actual size.
        // If the window is smaller than the image, scale it down to fit perfectly (contain).
        // Otherwise, render it at exactly 1:1 scale in the center of the canvas.
        const widthScale = canvas.width / img.width;
        const heightScale = canvas.height / img.height;
        const scale = Math.min(widthScale, heightScale, 1); // Cap scale at 1.0 to prevent pixelation

        const drawWidth = img.width * scale;
        const drawHeight = img.height * scale;
        const offsetX = (canvas.width - drawWidth) / 2;
        const offsetY = (canvas.height - drawHeight) / 2;

        ctx.fillStyle = '#050505'; // Match dark mode background matching the car image dark spaces
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Use smooth rendering
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      }
      
      animationFrameId = requestAnimationFrame(render);
    };

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      render(); // Force re-render on resize
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    
    // Start render loop
    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [images, loadingProgress]);

  return (
    <div className="sticky top-0 left-0 w-full h-screen bg-[#050505] overflow-hidden">
      <canvas
        ref={canvasRef}
        className="block w-full h-full object-cover"
      />
      {loadingProgress < 100 && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#050505] z-50">
          <div className="text-[#C0C0C0] text-sm tracking-widest uppercase mb-4">
            Loading Engine Modules...
          </div>
          <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#00FFC6] transition-all duration-300"
              style={{ width: `${loadingProgress}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
