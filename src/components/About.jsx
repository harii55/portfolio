
import { useState } from 'react';

const About = () => {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <section className="section">
      <div className="about-container">
        <h2 className="section-title" style={{ textAlign: 'left' }}>
          Hey, there! 👋
        </h2>

        <div className="about-layout">
          <div className="about-content">
            <p className="about-text">
              I'm a Full Stack Developer deeply interested in backend systems. I enjoy learning new skills, experimenting with ideas, and turning them into projects that are both useful and meaningful. For me, coding is part of a larger journey of self-development!
            </p>

            <p className="about-text">
              Currently, I'm working on NeroSpatial, where we're building spatially aware AI tutors, brought to life through smart glasses and interactive toys. I handle the Backend and AI Infrastructure, ensuring our systems remain scalable and reliable as we bring intelligent learning experiences to the real world.
            </p>
          </div>

          <div className="about-image-card">
            <div className="image-upload-container">
              {preview ? (
                <div className="image-preview">
                  <img src={preview} alt="Profile" className="preview-image" />
                  <button 
                    className="change-image-btn"
                    onClick={() => document.getElementById('image-input').click()}
                  >
                    Change Image
                  </button>
                </div>
              ) : (
                <label htmlFor="image-input" className="upload-label">
                  <div className="upload-placeholder">
                    <svg 
                      className="upload-icon" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        strokeWidth={2} 
                        d="M12 4v16m8-8H4" 
                      />
                    </svg>
                    <span className="upload-text">Upload Image</span>
                  </div>
                </label>
              )}
              <input
                id="image-input"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden-input"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
