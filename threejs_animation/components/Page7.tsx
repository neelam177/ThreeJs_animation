"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Page7 = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    
    if (!context) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      render();
    };

    window.addEventListener("resize", handleResize);

    const files = (index: number) => {
      const baseUrl = "https://thisismagma.com/assets/home/lore/seq/";
      return `${baseUrl}${index + 1}.webp?2`;
    };

    const frameCount = 136;
    const images: HTMLImageElement[] = [];
    const imageSeq = { frame: 1 };

    // Preload images
    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      img.src = files(i);
      images.push(img);
    }

    const scaleImage = (img: HTMLImageElement, ctx: CanvasRenderingContext2D) => {
      const canvas = ctx.canvas;
      const hRatio = canvas.width / img.width;
      const vRatio = canvas.height / img.height;
      const ratio = Math.max(hRatio, vRatio);
      const centerShift_x = (canvas.width - img.width * ratio) / 2;
      const centerShift_y = (canvas.height - img.height * ratio) / 2;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(
        img,
        0,
        0,
        img.width,
        img.height,
        centerShift_x,
        centerShift_y,
        img.width * ratio,
        img.height * ratio
      );
    };

    const render = () => {
      if (images[imageSeq.frame]) {
        scaleImage(images[imageSeq.frame], context);
      }
    };

    // GSAP Animation for canvas
    gsap.to(imageSeq, {
      frame: frameCount - 1,
      snap: "frame",
      ease: "none",
      scrollTrigger: {
        scrub: 0.5,
        trigger: canvasRef.current,
        start: "top top",
        end: "250% top",
      },
      onUpdate: render,
    });

    // GSAP Animation for circle scaling
    if (circleRef.current) {
      gsap.to(circleRef.current, {
        scrollTrigger: {
          trigger: circleRef.current,
          scrub: 0.5,
        },
        scale: 1.5,
      });
    }

    // Pin the section
    ScrollTrigger.create({
      trigger: canvasRef.current?.parentElement,
      pin: true,
      start: "top top",
      end: "250% top",
    });

    // Initial render when first image loads
    if (images[1]) {
      images[1].onload = render;
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div className="relative h-screen w-screen bg-[#0a3cce]">
      <canvas 
        ref={canvasRef}
        className="relative max-w-screen max-h-screen"
      />
      
      {/* Circular overlay */}
      <div 
        ref={circleRef}
        className="flex items-center justify-center absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 h-[30vw] w-[30vw] rounded-full border border-white"
      >
        <div className="h-[70%] w-[70%] rounded-full bg-transparent border border-white">
        </div>
      </div>
    </div>
  );
};

export default Page7;