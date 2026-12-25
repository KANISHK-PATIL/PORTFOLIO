import { useCallback, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ComicNav } from './components/navigation/ComicNav';
import { CustomCursor } from './components/interactions/CustomCursor/CustomCursor';
import { ComicIntro } from './components/interactions/ComicIntro/ComicIntro';
import { BgAudio } from './components/interactions/BgAudio/BgAudio';
import { AutoScroll } from './components/interactions/AutoScroll/AutoScroll';
import { InkTransition } from './components/interactions/InkTransition/InkTransition';
import { Entrance } from './components/scenes/Entrance/Entrance';
import { About } from './components/scenes/About/About';
import { Journey } from './components/scenes/Journey/Journey';
import { ProjectShelf } from './components/scenes/ProjectShelf/ProjectShelf';
import { CaseStudies } from './components/scenes/CaseStudies/CaseStudies';
import { Fall } from './components/scenes/Fall/Fall';
import { Arsenal } from './components/scenes/Arsenal/Arsenal';
import { Missions } from './components/scenes/Missions/Missions';
import { Leadership } from './components/scenes/Leadership/Leadership';
import { Achievements } from './components/scenes/Achievements/Achievements';
import { BeyondCoding } from './components/scenes/BeyondCoding/BeyondCoding';
import { TitleCard } from './components/scenes/TitleCard/TitleCard';
import { Contact } from './components/scenes/Contact/Contact';
import { useReducedMotion } from './hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export function App() {
  const reducedMotion = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onLock = () => lenis.stop();
    const onUnlock = () => lenis.start();
    const onRefresh = () => ScrollTrigger.refresh();
    window.addEventListener('dossier:lock', onLock);
    window.addEventListener('dossier:unlock', onUnlock);
    window.addEventListener('load', onRefresh);
    window.addEventListener('orientationchange', onRefresh);

    const refreshTimer = window.setTimeout(onRefresh, 350);

    return () => {
      window.clearTimeout(refreshTimer);
      window.removeEventListener('dossier:lock', onLock);
      window.removeEventListener('dossier:unlock', onUnlock);
      window.removeEventListener('load', onRefresh);
      window.removeEventListener('orientationchange', onRefresh);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  const handleNavigate = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.05 });
    } else {
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  }, [reducedMotion]);

  return (
    <>
      <div className="paper-grain-overlay" aria-hidden="true" />
      <CustomCursor />
      {/* Chapter 01 — Intro Movie (10s, plays once, Skip + Escape) */}
      <ComicIntro />
      <ComicNav onNavigate={handleNavigate} />
      <BgAudio />
      <AutoScroll />

      <main>
        {/* ACT 01 — THE ORIGIN */}
        <Entrance onSkipToProjects={() => handleNavigate('projects')} />
        <InkTransition topColor="#D7140E" bottomColor="#EFEAE0" variant="jagged" />
        <About />
        <InkTransition topColor="#EFEAE0" bottomColor="#D7140E" variant="slash" />
        <Journey />
        <InkTransition topColor="#D7140E" bottomColor="#D7140E" variant="drip" />

        {/* ACT 02 — THE BUILDER */}
        <ProjectShelf />
        <InkTransition topColor="#D7140E" bottomColor="#EFEAE0" variant="jagged" />
        <CaseStudies />
        <InkTransition topColor="#EFEAE0" bottomColor="#EFEAE0" variant="slash" />
        <Fall />
        <InkTransition topColor="#EFEAE0" bottomColor="#0B0908" variant="drip" />
        <Arsenal />
        <InkTransition topColor="#0B0908" bottomColor="#D7140E" variant="jagged" />

        {/* ACT 03 — THE CHALLENGES */}
        <Missions />
        <InkTransition topColor="#D7140E" bottomColor="#EFEAE0" variant="slash" />
        <Leadership />
        <InkTransition topColor="#EFEAE0" bottomColor="#0B0908" variant="drip" />
        <Achievements />
        <InkTransition topColor="#0B0908" bottomColor="#EFEAE0" variant="jagged" />
        <BeyondCoding />
        <InkTransition topColor="#EFEAE0" bottomColor="#D7140E" variant="slash" />

        {/* ACT 04 — THE FUTURE */}
        <TitleCard />
        <InkTransition topColor="#D7140E" bottomColor="#470705" variant="drip" />
        <Contact />
      </main>
    </>
  );
}

export default App;
