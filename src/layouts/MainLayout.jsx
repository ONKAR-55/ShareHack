import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';

const MainLayout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-black text-gray-200 font-sans">
      <Navbar />
      <main className="grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* <Outlet /> */}
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
