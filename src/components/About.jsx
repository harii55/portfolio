const About = () => {
  return (
    <section className="section">
      <div className="about-container">
        <h2 className="section-title" style={{ textAlign: 'left' }}>
          Hey, there! 👋
        </h2>

        <div className="about-layout">
          <div className="about-content">
            <p className="about-text">
              I'm Hariny, a Full Stack Developer deeply interested in backend systems. I enjoy learning new skills, experimenting with ideas, and turning them into projects that are both useful and meaningful. For me, coding is part of a larger journey of self-development!
            </p>

            <p className="about-text">
              Currently, I'm working on NeroSpatial, where we're building spatially aware AI tutors, brought to life through smart glasses and interactive toys. I handle the Backend and AI Infrastructure, ensuring our systems remain scalable and reliable as we bring intelligent learning experiences to the real world.
            </p>
          </div>

          <div className="about-illustration">
            <img 
              src="/pic.png" 
              alt="Developer Illustration" 
              className="illustration-image" 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
