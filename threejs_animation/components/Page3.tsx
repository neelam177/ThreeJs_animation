"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Page3 = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    
    if (!context) return;

    // Set canvas size
    const setCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    setCanvasSize();
    window.addEventListener("resize", setCanvasSize);

    // Image paths from the frames
    const imagePaths = [
      "/frames00007.png", "/frames00010.png", "/frames00013.png", "/frames00016.png",
      "/frames00019.png", "/frames00022.png", "/frames00025.png", "/frames00028.png",
      "/frames00031.png", "/frames00034.png", "/frames00037.png", "/frames00040.png",
      "/frames00043.png", "/frames00046.png", "/frames00049.png", "/frames00052.png",
      "/frames00055.png", "/frames00058.png", "/frames00061.png", "/frames00064.png",
      "/frames00067.png", "/frames00070.png", "/frames00073.png", "/frames00076.png",
      "/frames00079.png", "/frames00082.png", "/frames00085.png", "/frames00088.png",
      "/frames00091.png", "/frames00094.png", "/frames00097.png", "/frames00100.png",
      "/frames00103.png", "/frames00106.png", "/frames00109.png", "/frames00112.png",
      "/frames00115.png", "/frames00118.png", "/frames00121.png", "/frames00124.png",
      "/frames00127.png", "/frames00130.png", "/frames00133.png", "/frames00136.png",
      "/frames00139.png", "/frames00142.png", "/frames00145.png", "/frames00148.png",
      "/frames00151.png", "/frames00154.png", "/frames00157.png", "/frames00160.png",
      "/frames00163.png", "/frames00166.png", "/frames00169.png", "/frames00172.png",
      "/frames00175.png", "/frames00178.png", "/frames00181.png", "/frames00184.png",
      "/frames00187.png", "/frames00190.png", "/frames00193.png", "/frames00196.png",
      "/frames00199.png", "/frames00202.png"
    ];

    const frameCount = imagePaths.length;
    const images: HTMLImageElement[] = [];
    const imageSeq = { frame: 0 };

    // Preload images
    let loadedCount = 0;
    imagePaths.forEach((path, index) => {
      const img = new Image();
      img.onload = () => {
        loadedCount++;
        if (loadedCount === 1) {
          render(); // Render first image when loaded
        }
      };
      img.src = path;
      images[index] = img;
    });

    const scaleImage = (img: HTMLImageElement, ctx: CanvasRenderingContext2D) => {
      if (!img.complete) return;
      
      const canvas = ctx.canvas;
      const hRatio = canvas.width / img.width;
      const vRatio = canvas.height / img.height;
      const ratio = Math.max(hRatio, vRatio);
      const centerShift_x = (canvas.width - img.width * ratio) / 2;
      const centerShift_y = (canvas.height - img.height * ratio) / 2;
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(
        img,
        0, 0, img.width, img.height,
        centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
      );
    };

    const render = () => {
      const currentFrame = Math.floor(imageSeq.frame);
      if (images[currentFrame] && images[currentFrame].complete) {
        scaleImage(images[currentFrame], context);
      }
    };

    // GSAP Animation
    gsap.to(imageSeq, {
      frame: frameCount - 1,
      snap: "frame",
      ease: "none",
      scrollTrigger: {
        trigger: canvas,
        start: "top top",
        end: "250% top",
        scrub: 0.5,
      },
      onUpdate: render,
    });

    // Pin the section
    ScrollTrigger.create({
      trigger: canvas.parentElement,
      pin: true,
      start: "top top",
      end: "250% top",
    });

    return () => {
      window.removeEventListener("resize", setCanvasSize);
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div className="relative h-screen w-screen">
      <canvas 
        ref={canvasRef}
        className="relative max-h-screen max-w-screen"
      />
    </div>
  );
};

export default Page3;