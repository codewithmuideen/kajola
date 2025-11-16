import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import GlobalStyles from './GlobalStyles';
import Navbar from './components/Navbar';
import KajolaIjesaSlider from './components/KajolaIjesaSlider';
import WelcomeSection from './components/WelcomeSection';
import KajolaIjesOverview from './components/KajolaIjesaOverview';
import AboutKajola from './components/AboutKajola';
import KajolaFooter from './components/KajolaFooter';
function App() {
  return (
    <Router>
      <div className="bg-white text-brand-gray-text">
        <GlobalStyles />
        <Navbar />
         <KajolaIjesaSlider /><br /><br />
         <WelcomeSection />
         <KajolaIjesOverview />
         <AboutKajola />
        <main>
          <Routes>
          </Routes>
        </main>
        <KajolaFooter />
      </div>
    </Router>
  );
}

export default App;
