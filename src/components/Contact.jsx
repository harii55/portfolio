import { Mail, Github, Linkedin, Twitter } from 'lucide-react';

const Contact = () => {
  const email = 'harinypatel@gmail.com';
  const github = 'https://github.com/harii55';
  const linkedin = 'https://www.linkedin.com/in/harinypatel';
  const twitter = 'https://twitter.com/harinypatel';
  const gmailCompose = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`;

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-description">
          I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
        </p>

        <div className="contact-socials">
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-social-link"
          >
            <Github size={24} />
          </a>
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-social-link"
          >
            <Linkedin size={24} />
          </a>
          <a
            href={twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-social-link"
          >
            <Twitter size={24} />
          </a>
          <a
            href={`mailto:${email}`}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-social-link"
          >
            <Mail size={24} />
          </a>
        </div>

        
      </div>
    </section>
  );
};

export default Contact;
