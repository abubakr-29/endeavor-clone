import { MoveRight } from "lucide-react";

const CareersSection = () => {
  return (
    <section className="relative w-full h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <img
        src="https://picsum.photos/1200/600?random=5"
        alt="Office background"
        className="absolute inset-0 w-full h-full object-cover -z-10"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40 z-10" />

      <div className="container mx-auto z-20 px-16 md:px-24">
        <div className="max-w-xl text-white">
          <div>
            <h1 className="text-sm font-medium mb-2 tracking-wider uppercase">
              Careers
            </h1>
            <div className="w-[1px] h-10 bg-white mb-1"></div>
            <h2 className="font-special2 font-[400] italic text-2xl md:text-3xl lg:text-4xl uppercase">
              THE PEOPLE WHO
            </h2>
            <h2 className="font-special2 font-[700] text-[#D9CBB3] text-3xl md:text-4xl lg:text-5xl tracking-wider uppercase">
              Power Us
            </h2>
          </div>
          <p className="text-sm md:text-base text-gray-200 mt-4 mb-8 leading-normal">
            Join the more than 8,000 employees across more than 35 countries and
            territories helping to write the future of sports and entertainment.
          </p>
          <a
            href="#"
            className="group flex gap-2 text-sm md:text-base font-semibold text-white hover:text-[#D9CBB3]  transition-colors"
          >
            EXPLORE OUR OPPORTUNITIES{" "}
            <MoveRight className="group-hover:translate-x-2 duration-300 transition-all" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default CareersSection;
