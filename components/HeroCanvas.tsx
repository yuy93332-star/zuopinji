import React, { useRef, useEffect } from 'react';

// A "matrix" style digital rain or a distorted grid effect
export const HeroCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = window.innerWidth;
    let height = window.innerHeight;

    canvas.width = width;
    canvas.height = height;

    // Grid config
    const gridSize = 40;
    const points: {x: number, y: number, originX: number, originY: number}[] = [];

    // Initialize Grid Points
    for(let x = 0; x <= width; x += gridSize) {
        for(let y = 0; y <= height; y += gridSize) {
            points.push({
                x, 
                y, 
                originX: x, 
                originY: y
            });
        }
    }

    let time = 0;

    const render = () => {
      ctx.fillStyle = '#0a0a0a';
      ctx.fillRect(0, 0, width, height);
      
      ctx.strokeStyle = '#1a1a1a';
      ctx.lineWidth = 1;

      time += 0.015;

      // Draw Grid
      ctx.beginPath();
      
      points.forEach(p => {
        // Wave distortion effect
        const distX = Math.sin(p.originY * 0.01 + time) * 15;
        const distY = Math.cos(p.originX * 0.01 + time) * 15;
        
        p.x = p.originX + distX;
        p.y = p.originY + distY;

        // Draw small dots
        ctx.fillStyle = '#ccff00';
        // Only draw some dots to create a "code" feel
        if (Math.random() > 0.99) {
           ctx.fillRect(p.x, p.y, 2, 2);
        }
      });
      
      // Draw lines connecting points (simplified for performance)
      // This is computationally heavy, so we only draw horizontal lines
      for(let i = 0; i < points.length; i++) {
          const p = points[i];
          // Connect to right neighbor
          const rightNeighbor = points[i + Math.floor(height/gridSize) + 1]; 
          
          if(Math.random() > 0.95) {
             ctx.moveTo(p.x, p.y);
             ctx.lineTo(p.x + 20, p.y); // Short tech lines
             ctx.strokeStyle = 'rgba(204, 255, 0, 0.2)';
             ctx.stroke();
             ctx.beginPath();
          }
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
        // Re-init points
        points.length = 0;
        for(let x = 0; x <= width; x += gridSize) {
            for(let y = 0; y <= height; y += gridSize) {
                points.push({x, y, originX: x, originY: y});
            }
        }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute top-0 left-0 w-full h-full opacity-40 pointer-events-none"
    />
  );
};
