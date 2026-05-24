import { useState } from 'react';

const stats = [
  { target: 50, suffix: 'K+', label: 'STUDENTS' },
  { target: 30, suffix: 'K+', label: 'COMPANIES' },
  { target: 15, suffix: 'K+', label: 'PROJECTS' },
];

export default function HeroMain() {
  const [formData, setFormData] = useState({
    lookingFor: 'Student Talent',
    projectType: 'Type | Web Development',
  });

  return (
    <section className="hero-main" id="hero-main">
      <div className="hero-main__bg">
        <video
          autoPlay
          muted
          loop
          playsInline
          src="/bg-video.mp4"
        />
      </div>
      <div className="container hero-main__inner">
        <div className="hero-main__left">
          <span className="badge badge--filled" id="platform-badge">
            #1 STUDENT PROJECT PLATFORM
          </span>
          <h1 className="hero-main__title">
            Your complete<br />project platform
          </h1>
          <p className="hero-main__desc">
            Connect students with real-world projects. Discover the power of
            blockchain technology, the backbone of cryptocurrency, and how it
            drives transparency.
          </p>
          <div className="hero-main__stats" id="stats">
            {stats.map((s, i) => (
              <div className="stat" key={i}>
                <span>
                  <span className="stat__number">{s.target}</span>
                  <span className="stat__suffix">{s.suffix}</span>
                </span>
                <span className="stat__label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-main__right">
          <div className="project-form" id="project-form">
            <h3 className="project-form__title">Start Your Project</h3>
            <div className="project-form__group">
              <label className="project-form__label">Looking for</label>
              <div className="project-form__select-wrap">
                <select
                  className="project-form__select"
                  id="looking-for"
                  value={formData.lookingFor}
                  onChange={(e) =>
                    setFormData({ ...formData, lookingFor: e.target.value })
                  }
                >
                  <option>Student Talent</option>
                  <option>Company Partner</option>
                  <option>Mentor</option>
                </select>
              </div>
            </div>
            <div className="project-form__group">
              <label className="project-form__label">Project Type</label>
              <div className="project-form__select-wrap">
                <select
                  className="project-form__select"
                  id="project-type"
                  value={formData.projectType}
                  onChange={(e) =>
                    setFormData({ ...formData, projectType: e.target.value })
                  }
                >
                  <option>Type | Web Development</option>
                  <option>Type | Mobile Development</option>
                  <option>Type | Data Science</option>
                  <option>Type | UI/UX Design</option>
                </select>
              </div>
            </div>
            <p className="project-form__note">
              THE PRICE WILL BE RECALCULATED IN <strong>24-48 HOURS</strong>
            </p>
            <button className="project-form__terms">Terms and Conditions</button>
            <button className="project-form__btn" id="start-creating-btn">
              Start Creating
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
