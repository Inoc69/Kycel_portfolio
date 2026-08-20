import { Header } from './components/header';
import { Home } from './pages/home';
import { About } from './components/about';
import { Skills } from './components/skills';
import { Footer } from './components/footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8EFE4] flex flex-col justify-between scroll-smooth">
      <Header />
      <Home />
      <About />
      <Skills />
      <Footer />
    </div>
  );
}