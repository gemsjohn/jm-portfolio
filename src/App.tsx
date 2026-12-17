import { Check } from 'lucide-react';
import { useState } from 'react';
import resumePdfUrl from './assets/pdf/John_Martin_Resume.pdf';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectGallery } from './components/ProjectGallery';
import { ProjectModal } from './components/ProjectModal';
import { SkillsSection } from './components/SkillsSection';
import type { HardwareProject } from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<HardwareProject | null>(null);
  const [resumeToast, setResumeToast] = useState(false);

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = resumePdfUrl;
    link.download = 'John_Martin_Resume.pdf'; // Filename saved to the user's computer
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setResumeToast(true);
    setTimeout(() => setResumeToast(false), 3000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-slate-900">
      <Navbar onDownloadResume={handleDownloadResume} />

      <main className="flex-1">
        <Hero onDownloadResume={handleDownloadResume} />
        <ProjectGallery onSelectProject={setSelectedProject} />
        <SkillsSection />
        {/* <ResumeSection onDownloadResume={handleDownloadResume} /> */}
        <ContactSection />
      </main>

      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {resumeToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 bg-slate-900 text-white text-sm font-medium rounded-lg shadow-lg border border-slate-700 no-print"
        >
          <Check className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
          <span>Downloaded John_Martin_Resume.pdf</span>
        </div>
      )}
    </div>
  );
}
