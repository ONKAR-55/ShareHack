import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar.jsx';
import Footer from '../components/Footer/Footer.jsx';

const MainLayout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-black text-gray-200 font-sans">
      <Navbar />
      <main className="grow w-8xl  py-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
