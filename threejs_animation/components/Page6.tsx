"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Page6 = () => {
  const h1Ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (h1Ref.current) {
      // Split text into spans
      const text = h1Ref.current.textContent || "";
      const spans = text.split("").map(char => `<span>${char}</span>`).join("");
      h1Ref.current.innerHTML = spans;

      // Animate spans
      gsap.to(h1Ref.current.querySelectorAll("span"), {
        scrollTrigger: {
          trigger: h1Ref.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5,
        },
        stagger: 0.2,
        color: "#fff",
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div 
      className="flex items-start justify-center relative h-screen w-screen bg-[#0a3cce] flex-col" 
      style={{
        fontFamily: 'var(--font-jost)',
        padding: '0vw 8vw'
      }}
    >
      <h3 
        className="font-thin text-white"
        style={{ 
          marginLeft: '15vw',
          marginBottom: '2vw'
        }}
      >
        INCREASE YOUR DIGITAL TWIN TOKEN'S VALUE
      </h3>
      <h1 
        ref={h1Ref}
        className="font-thin text-[#ffffff53]"
        style={{ 
          marginLeft: '15vw',
          fontSize: '3vw',
          width: '70%'
        }}
      >
        DTT data increases the value of your digital asset by lowering operational costs, improving energy use, assisting commercialization, and boosting the liquidity of your building.
      </h1>
    </div>
  );
};

export default Page6;