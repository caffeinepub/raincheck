import RaincheckNavbar from './components/RaincheckNavbar';
import HeroSection from './components/HeroSection';
import CustomLabSection from './components/CustomLabSection';
import CategoryGridSection from './components/CategoryGridSection';
import ProductRowSection from './components/ProductRowSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-white">
      <RaincheckNavbar />
      <main>
        <HeroSection />
        <CustomLabSection />
        <CategoryGridSection />
        <ProductRowSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
