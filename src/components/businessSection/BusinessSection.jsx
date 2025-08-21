import { useState, useEffect, useRef } from "react";

const BusinessSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current || isVisible) return;

      const section = sectionRef.current;
      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      // Check if section is fully visible in the viewport
      if (rect.top >= 0 && rect.bottom <= viewportHeight - 100) {
        setIsVisible(true);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check initial state

    return () => window.removeEventListener("scroll", handleScroll);
  }, [isVisible]);

  return (
    <section ref={sectionRef} className="relative py-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-4 lg:gap-0 lg:justify-between">
          {/* Left Column - Header */}
          <div className="w-full lg:w-2/5">
            <h2 className="text-sm font-medium mb-2 tracking-wider uppercase">
              OUR BUSINESSES
            </h2>
            <div className="w-[1px] h-10 bg-black"></div>
            <h1 className="font-special2 text-3xl md:text-4xl lg:text-5xl font-bold text-black leading-tight tracking-wider">
              THE ENDEAVOR <br className="hidden lg:block" /> NETWORK
            </h1>
          </div>

          {/* Right Column - Description */}
          <div className="w-full lg:w-3/5 space-y-6 flex flex-col items-center justify-end">
            <p className="text-sm leading-relaxed">
              From our origins as a Hollywood talent agency, we have grown
              organically and through acquisition to create a portfolio of
              businesses and capabilities across the sports and entertainment
              ecosystem.
            </p>
            <p className="text-sm leading-relaxed">
              We specialize in talent representation through entertainment
              agency WME; brand licensing through IMG Licensing; full-service
              marketing through global cultural marketing agency 1GOver90; and
              premium sports and entertainment through TKO Group Holdings, which
              comprises UFC, WWE, PBR, IMG, and On Location.
            </p>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-black">
        <div
          className={`h-[2px] bg-black transition-all duration-2000 ease-in-out ${
            isVisible ? "w-full" : "w-0"
          }`}
        />
      </div>
    </section>
  );
};

export default BusinessSection;
