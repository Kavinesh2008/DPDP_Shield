import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { LandingPage } from './pages/LandingPage';

export function App() {
  return (
    <div className="flex min-h-screen flex-col bg-[#070B14] text-slate-100">
      <Navbar />
      <div className="flex-1">
        <LandingPage />
      </div>
      <Footer />
    </div>
  );
}

export default App;
