import BlogHeader from "./components/BlogHeader";
import BlogHero from "./components/BlogHero";
import TheProblem from "./components/TheProblem";
import InitialSolution from "./components/InitialSolution";
import WhyItFailed from "./components/WhyItFailed";
import TheRedesign from "./components/TheRedesign";
import ArchitectureDiagram from "./components/ArchitectureDiagram";
import WhatsWorking from "./components/WhatsWorking";
import Difficulties from "./components/Difficulties";
import BlogFooter from "./components/BlogFooter";
import MappingVisualization from "./pages/MappingVisualization";
import { Route, Routes } from "react-router-dom";

function MainPage() {
  return (
    <>
      <BlogHeader />
      <BlogHero />
      <TheProblem />
      <InitialSolution />
      <WhyItFailed />
      <TheRedesign />
      <ArchitectureDiagram />
      <WhatsWorking />
      <Difficulties />
      <BlogFooter />
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainPage />} />
      <Route path="/mapping" element={<MappingVisualization />} />
    </Routes>
  );
}

export default App;
