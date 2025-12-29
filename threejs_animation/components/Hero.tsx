const Hero = () => {
  return (
    <div className="relative h-screen w-screen">
      {/* Navigation */}
      <nav className="absolute top-0 left-0 w-full h-[10vh] flex items-center justify-between px-8 z-10">
        <img 
          src="/Screenshot 2023-05-30 220719.png" 
          alt="Logo" 
          className="w-[9%] -mt-[1.7vw]"
        />
        <div className="flex gap-4">
          <button className="rounded-full bg-[#0b48ed] border border-white text-white text-[15px]" style={{fontFamily: 'var(--font-jost)' ,padding: '10px 20px'}}>
            Book a Demo
          </button>
          <button className="rounded-full bg-[#0b48ed] border border-white text-white" style={{padding: '10px 20px'}}>
            <i className="ri-menu-fill"></i>
          </button>
        </div>
      </nav>

      {/* Bottom Content */}
      <div className="absolute bottom-[5%] left-[10%] h-[35vh] w-[50vw]">
        <h1 className="text-white text-[5vw] font-thin leading-none" style={{fontFamily: 'var(--font-jost)'}}>
          Experience Real <br /> Estate Agility
        </h1>
        <div className="absolute bottom-0 h-[35%] w-full flex items-center justify-between">
          <h4 className="text-white text-[1.3vw] font-thin" style={{fontFamily: 'var(--font-jost)'}}>
            Create a digital twin of your existing building <br /> 
            and release the potential of Web3.
          </h4>
          <button className="rounded-full bg-white text-[#0b48ed] text-base" style={{fontFamily: 'var(--font-kfol)',padding: '10px 20px'}}>
            LEARN MORE
          </button>
        </div>
      </div>

      {/* Background Video */}
      <video 
        src="https://thisismagma.com/wp-content/themes/magma/assets/home/hero/1.mp4?2" 
        autoPlay 
        loop 
        muted
        className="h-full w-full object-cover"
      />
    </div>
  );
};

export default Hero