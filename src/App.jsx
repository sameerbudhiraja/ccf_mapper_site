import { lazy, Suspense } from "react";
import BlogHeader from "./components/BlogHeader";
import BlogHero from "./components/BlogHero";
import TheProblem from "./components/TheProblem";
import InitialSolution from "./components/InitialSolution";
import WhyItFailed from "./components/WhyItFailed";
import TheRedesign from "./components/TheRedesign";
import WhatsWorking from "./components/WhatsWorking";
import Difficulties from "./components/Difficulties";
import BlogFooter from "./components/BlogFooter";
import { Route, Routes } from "react-router-dom";

const MappingVisualization = lazy(() => import("./pages/MappingVisualization"));
const ArchitectureDiagram = lazy(
  () => import("./components/ArchitectureDiagram"),
);

function AppLoadingFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        minHeight: "40vh",
        display: "grid",
        placeItems: "center",
        fontSize: "var(--text-sm)",
        color: "var(--gray-600)",
      }}
    >
      Loading…
    </div>
  );
}

function MainPage() {
  return (
    <>
      <BlogHeader />
      <BlogHero />
      <TheProblem />
      <InitialSolution />
      <WhyItFailed />
      <TheRedesign />
      <Suspense fallback={<AppLoadingFallback />}>
        <ArchitectureDiagram />
      </Suspense>
      <WhatsWorking />
      <Difficulties />
      <BlogFooter />
    </>
  );
}

function App() {
  return (
    <>
      <div className="mobile-desktop-notice" role="status" aria-live="polite">
        Switch to desktop mode for better view.
      </div>
      <Suspense fallback={<AppLoadingFallback />}>
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route path="/mapping" element={<MappingVisualization />} />
          <Route path="*" element={<MainPage />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
