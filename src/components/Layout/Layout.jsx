import { Outlet } from "react-router-dom";
import Navbar from "../navbar/Navbar";
import Footer from "../footerSection/Footer";

const Layout = () => {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default Layout;
