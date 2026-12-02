import { lazy, useCallback, useState } from 'react';
import { LayoutGroup } from 'framer-motion';
import BackToTop from './components/BackToTop';
import Footer from './components/Footer';
import Header from './components/Header';
import LazySection from './components/LazySection';
import LetoLoader from './components/LetoLoader';
import ScrollProgressBar from './components/ScrollProgressBar';
import SectionDivider from './components/SectionDivider';
import { PageReadyContext } from './context/PageReadyContext';
import HeroSection from './sections/HeroSection';

const ProblemSection = lazy(() => import('./sections/ProblemSection'));
const SolutionSection = lazy(() => import('./sections/SolutionSection'));
const WorkflowSection = lazy(() => import('./sections/WorkflowSection'));
const SimulatorSection = lazy(() => import('./sections/SimulatorSection'));
const ResultsSection = lazy(() => import('./sections/ResultsSection'));
const RoadmapSection = lazy(() => import('./sections/RoadmapSection'));
const ContactSection = lazy(() => import('./sections/ContactSection'));

export default function App() {
  const [showLoader, setShowLoader] = useState(true);
  const [loaderExiting, setLoaderExiting] = useState(false);
  const [pageReady, setPageReady] = useState(false);

  const handleLoaderExitStart = useCallback(() => {
    // Ativa o wordmark no Header no instante da saída para o layoutId deslizar do loader até o Header
    setLoaderExiting(true);
  }, []);

  const handleLoaderComplete = useCallback(() => {
    setShowLoader(false);
    setLoaderExiting(true);
    setPageReady(true);

    requestAnimationFrame(() => {
      const heroHeading = document.getElementById('hero-title');
      if (heroHeading && typeof heroHeading.focus === 'function') {
        heroHeading.focus({ preventScroll: true });
      }
    });
  }, []);

  return (
    <PageReadyContext.Provider value={pageReady}>
      <LayoutGroup>
        <div className="min-h-screen bg-leto-bg text-leto-body">
          {showLoader && (
            <LetoLoader
              onExitStart={handleLoaderExitStart}
              onComplete={handleLoaderComplete}
            />
          )}
          <ScrollProgressBar />

          <a
            href="#conteudo-principal"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-xl focus:bg-leto-navy focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
          >
            Pular para o conteúdo principal
          </a>

          <Header showBrandWordmark={loaderExiting || !showLoader} />

          <main id="conteudo-principal" className="pt-16">
            <HeroSection />
            <SectionDivider from="#FFFFFF" to="#F5F9FC" />

            <LazySection id="problema" minHeight={720}>
              <ProblemSection />
            </LazySection>
            <SectionDivider from="#F5F9FC" to="#FFFFFF" flip />

            <LazySection id="solucao" minHeight={680}>
              <SolutionSection />
            </LazySection>
            <SectionDivider from="#FFFFFF" to="#F5F9FC" />

            <LazySection id="como-funciona" minHeight={680}>
              <WorkflowSection />
            </LazySection>
            <SectionDivider from="#F5F9FC" to="#FFFFFF" flip />

            <LazySection id="simulador" minHeight={740}>
              <SimulatorSection />
            </LazySection>
            <SectionDivider from="#FFFFFF" to="#F5F9FC" />

            <LazySection id="resultados" minHeight={680}>
              <ResultsSection />
            </LazySection>
            <SectionDivider from="#F5F9FC" to="#FFFFFF" flip />

            <LazySection id="roadmap" minHeight={640}>
              <RoadmapSection />
            </LazySection>
            <SectionDivider from="#FFFFFF" to="#061A33" />

            <LazySection id="contato" minHeight={740}>
              <ContactSection />
            </LazySection>
            <SectionDivider from="#061A33" to="#FFFFFF" flip />
          </main>

          <Footer />
          <BackToTop />
        </div>
      </LayoutGroup>
    </PageReadyContext.Provider>
  );
}
