import { MoveRight } from "lucide-react";

const BusinessGallery = ({ items }) => {
  if (!items || items.length === 0) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
      {items.map((item, index) => (
        <div key={index} className="group cursor-pointer">
          {/* Image */}
          <div className="relative mb-6 overflow-hidden">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
            />
            {item.overlay && (
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                <h3 className="text-white text-center text-xl md:text-2xl font-bold tracking-wider">
                  {item.overlay}
                </h3>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold tracking-wide">
              {item.title}
            </h2>

            <p className="text-sm md:text-base leading-relaxed">
              {item.description}
            </p>

            {item.visitLink && (
              <div className="pt-2">
                <a
                  href={item.visitLink}
                  className="flex items-center font-medium hover:underline transition-all duration-300"
                >
                  <span className="mr-2">VISIT SITE</span>
                  <MoveRight className="h-4 w-4" />
                </a>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default BusinessGallery;
