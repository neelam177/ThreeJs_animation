"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const Page4 = () => {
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
      className="flex items-start justify-center flex-col relative h-screen w-screen bg-[#1137ca]" 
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
        CONNECT THE BUILDING'S TWIN TO YOUR STAKEHOLDERS
      </h3>
      <h1 
        ref={h1Ref}
        className="font-thin text-[#ffffff81]"
        style={{ 
          marginLeft: '15vw',
          width: '70%',
          fontSize: '3vw'
        }}
      >
        Users connect directly to the DTT without any intermediaries. As Stakeholder, they have the power to upload and verify information that enriches the Digital Twin Token. A Stakeholder's ability to access validated-data to perform tasks depends on their specific role.
      </h1>
    </div>
  );
};

export default Page4;