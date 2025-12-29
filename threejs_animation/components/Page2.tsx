"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Page2 = () => {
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
          end: "20% top",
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
      className="flex items-start justify-center flex-col h-screen w-screen relative text-white bg-[#0a3cce]"
      style={{
        fontFamily: 'var(--font-jost)',
        padding: '0vw 8vw'
      }}
    >
      <h2
        className="font-thin"
        style={{ marginBottom: '3vw' }}
      >
        CERTIFY YOUR BUILDING AS A DIGITAL TWIN TOKEN (DTT)
      </h2>
      <h1
        ref={h1Ref}
        className="font-thin text-[#dadada69]"
        style={{
          lineHeight: '1.3',
          width: '90%',
          fontSize: '4vw'
        }}
      >
        The Digital Twin Token is a unique digital asset backed by property data. Magma combines your building's components and systems essential information into a DTT.
      </h1>
    </div>
  );
};

export default Page2;