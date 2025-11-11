import { Server, Layout, Cpu, ArrowRight } from 'lucide-react';

const Hero = () => {
  const handleScrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-container">
        <h1 className="hero-title">Hariny Patel</h1>
        
        <p className="hero-subtitle">
          Backend-focused Full Stack Developer | CS Undergrad
        </p>

        <div className="hero-tags">
          <div className="hero-tag">
            <Server size={18} />
            <span className="hero-tag-text">Backend Development</span>
          </div>
          <div className="hero-tag">
            <Layout size={18} />
            <span className="hero-tag-text">System Design</span>
          </div>
          <div className="hero-tag">
            <Cpu size={18} />
            <span className="hero-tag-text">AI/LLM Integration</span>
          </div>
        </div>

        <button onClick={handleScrollToProjects} className="hero-cta">
          <span>View My Work</span>
          <ArrowRight size={20} />
        </button>
      </div>
    </section>
  );
};

export default Hero;
