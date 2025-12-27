"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Page5 = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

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
      const data = [
        "/bridges00004.png",
        "/bridges00007.png",
        "/bridges00010.png",
        "/bridges00013.png",
        "/bridges00016.png",
        "/bridges00019.png",
        "/bridges00022.png",
        "/bridges00025.png",
        "/bridges00028.png",
        "/bridges00031.png",
        "/bridges00034.png",
        "/bridges00037.png",
        "/bridges00040.png",
        "/bridges00043.png",
        "/bridges00046.png",
        "/bridges00049.png",
        "/bridges00052.png",
        "/bridges00055.png",
        "/bridges00058.png",
        "/bridges00061.png",
        "/bridges00064.png",
        "/bridges00067.png",
        "/bridges00070.png",
        "/bridges00073.png",
        "/bridges00076.png",
        "/bridges00079.png",
        "/bridges00082.png",
        "/bridges00085.png",
        "/bridges00088.png",
        "/bridges00091.png",
        "/bridges00094.png",
        "/bridges00097.png",
        "/bridges00100.png",
        "/bridges00103.png",
        "/bridges00106.png",
        "/bridges00109.png",
        "/bridges00112.png",
        "/bridges00115.png",
        "/bridges00118.png",
        "/bridges00121.png",
        "/bridges00124.png",
        "/bridges00127.png",
        "/bridges00130.png",
        "/bridges00133.png",
        "/bridges00136.png",
        "/bridges00139.png",
        "/bridges00142.png",
        "/bridges00145.png",
        "/bridges00148.png",
        "/bridges00151.png",
        "/bridges00154.png",
        "/bridges00157.png",
        "/bridges00160.png",
        "/bridges00163.png"
      ];
      return data[index];
    };

    const frameCount = 54;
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

    // GSAP Animation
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
    <div className="relative h-screen w-screen">
      <canvas 
        ref={canvasRef}
        className="relative max-w-screen max-h-screen"
      />
    </div>
  );
};

export default Page5;