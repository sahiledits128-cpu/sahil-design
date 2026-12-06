/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import type { PortfolioProject } from './config/portfolioConfig';
import { initAnalytics, trackEvent } from './utils/analytics';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { EducationSection } from './components/EducationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [selectedServiceType, setSelectedServiceType] = useState<string | undefined>(undefined);

  useEffect(() => {
    initAnalytics();
  }, []);

  const handleSelectProject = (project: PortfolioProject) => {
    setSelectedProject(project);
    trackEvent('view_portfolio_project', {
      project_id: project.id,
      project_category: project.category,
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050505] text-[#FAFAFA]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Preloader />
        <CustomCursor />
        <Navbar />

        <main id="main-content">
          <HeroSection onSelectProject={handleSelectProject} />
          <AboutSection />
          <PortfolioSection onSelectProject={handleSelectProject} />
          <ServicesSection onSelectService={setSelectedServiceType} />
          <TestimonialsSection />
          <EducationSection />
          <ContactSection preselectedProjectType={selectedServiceType} />
        </main>

        <Footer />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}
