const Education = () => {
  const education = [
    {
      institution: 'Scaler School of Technology',
      degree: "Bachelor's in CS",
      duration: 'Aug 2024 – 2028',
      // gpa: '8.0/10',
      location: 'Bengaluru',
    },
    {
      institution: 'Birla Institute of Technology and Science',
      degree: "Bachelor's in CS",
      duration: 'Aug 2024 – 2027',
      // gpa: '8.0/10',
      location: 'None',
    },
  ];

  return (
    <section id="education" className="section">
      <div className="section-container">
        <div className="section-header">
          <h2 className="section-title">Education</h2>
        </div>

        <div className="grid two-col">
          {education.map((edu, index) => (
            <div key={index} className="card">
              <h3 className="card-title">{edu.institution}</h3>
              <p className="card-description">{edu.degree}</p>
              <p className="section-meta">{edu.duration}</p>
              <div className="card-footer">
                {/* <span className="card-tag">GPA: {edu.gpa}</span> */}
                {edu.location && (
                  <span className="section-meta">{edu.location}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
