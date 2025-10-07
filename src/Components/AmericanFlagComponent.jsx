import React, { useRef, useEffect } from 'react';
import './AmericanFlagComponent.style.css';

const AmericanFlag = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    drawFlag(ctx);
  }, []);

  const drawFlag = (ctx) => {
    const width = 380;  // Canvas width 780
    const height = 200;  // Canvas height 400

    // Set canvas size
    ctx.canvas.width = width;
    ctx.canvas.height = height;

    // Draw red and white stripes
    const stripeHeight = height / 13;
    for (let i = 0; i < 13; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'red' : 'white';
      ctx.fillRect(0, i * stripeHeight, width, stripeHeight);
    }

    // Draw blue rectangle for the stars
    const blueWidth = width * 0.4;
    const blueHeight = stripeHeight * 7;
    ctx.fillStyle = 'blue';
    ctx.fillRect(0, 0, blueWidth, blueHeight);

    // Draw white stars
    const starRadius = 7;
    const starDiameter = starRadius * 2;
    const rows = 9;
    const cols = 11;
    const starSpacing = starDiameter * 1.5;
    ctx.fillStyle = 'white';
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        if ((row + col) % 2 === 0) {
          const x = (col * starSpacing) + (starSpacing / 2);
          const y = (row * starSpacing) + (starSpacing / 2);
          drawStar(ctx, x, y, starRadius);
        }
      }
    }
  };

  const drawStar = (ctx, cx, cy, spikes) => {
    const step = Math.PI / spikes;
    ctx.beginPath();
    ctx.moveTo(cx, cy - spikes);
    for (let i = 0; i < 2 * spikes; i++) {
      const angle = i * step;
      const x = cx + Math.cos(angle) * (i % 2 === 0 ? spikes : spikes / 2);
      const y = cy + Math.sin(angle) * (i % 2 === 0 ? spikes : spikes / 2);
      ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
  };

  return (
    <div className="flag-container">
      <canvas ref={canvasRef}></canvas>
    </div>
  );
};

export default AmericanFlag;
