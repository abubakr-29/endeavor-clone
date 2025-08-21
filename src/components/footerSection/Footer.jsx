const Footer = () => {
  return (
    <footer className="border-t border-black py-8">
      <div className="container mx-auto px-4 text-center text-sm font-special2 font-semibold tracking-wide text-black">
        {/* Contact Info */}
        <p className="mb-4">
          GENERAL INQUIRIES:{" "}
          <a href="mailto:inquiries@endeavorco.com" className="hover:underline">
            INQUIRIES@ENDEAVORCO.COM
          </a>{" "}
          / PRESS:{" "}
          <a href="mailto:press@endeavorco.com" className="hover:underline">
            PRESS@ENDEAVORCO.COM
          </a>
        </p>

        {/* Policy Links */}
        <div className="flex flex-wrap justify-center gap-4 mb-4">
          <a href="#" className="hover:underline">
            PRIVACY POLICY
          </a>
          <a href="#" className="hover:underline">
            TERMS OF USE
          </a>
          <a href="#" className="hover:underline">
            RECRUITING POLICIES
          </a>
          <a href="#" className="hover:underline">
            COOKIE POLICY
          </a>
          <a href="#" className="hover:underline">
            UK TAX STRATEGY FY25
          </a>
        </div>

        {/* Copyright */}
        <p className="text-[11px] uppercase">
          © 2025 Endeavor Operating Company, LLC. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
