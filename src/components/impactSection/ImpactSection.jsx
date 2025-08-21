const ImpactSection = () => {
  return (
    <section className="relative py-30">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16 lg:justify-between">
          {/* Left Column - Bigger Image */}
          <div className="w-full lg:w-1/2">
            <img
              src="https://picsum.photos/1200/800?random=7"
              alt="Social Impact"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Column - Smaller Text */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center">
            <div className="mb-6">
              <h2 className="text-sm font-medium mb-2 tracking-wider uppercase">
                Social Impact
              </h2>
              <div className="w-[1px] h-10 bg-black mb-4"></div>
              <h2 className="font-special2 font-[400] italic text-2xl md:text-3xl lg:text-4xl uppercase">
                The Influence
              </h2>
              <h2 className="font-special2 font-[700] text-3xl md:text-4xl lg:text-5xl tracking-wider uppercase">
                We Create
              </h2>
            </div>
            <div className="space-y-6">
              <p className="text-sm leading-relaxed">
                With one of the largest cultural footprints in the world,
                Endeavor has the unique ability to influence perception, frame
                collective understanding, and inspire change. Born from this
                responsibility is Endeavor Impact, our company-wide commitment
                to equality, democracy, and inclusion.
              </p>
              <p className="text-sm leading-relaxed">
                Endeavor Impact not only invests in these areas internally for
                employees, but also advocates for transformative change across
                the sports and entertainment industries on behalf of clients and
                communities through strategic partnerships with organizations,
                client initiatives, and cultural events.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImpactSection;
