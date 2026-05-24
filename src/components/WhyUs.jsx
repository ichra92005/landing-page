const cards = [
  {
    title: 'Portfolio Building',
    desc: 'Kickstart your career by working on real-world projects. Build a comprehensive portfolio that showcases your practical skills and problem-solving abilities to future employers, setting you apart in the competitive job market.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l3 7h7l-5.5 4.5 2 7L12 16l-6.5 4.5 2-7L2 9h7z" />
      </svg>
    ),
  },
  {
    title: 'Skill Matching',
    desc: 'Our intelligent algorithm connects you with projects that perfectly align with your current skillset and learning goals. Find opportunities where you can contribute meaningfully while expanding your technical expertise.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
  },
  {
    title: 'Verified Clients',
    desc: 'Work with confidence knowing that every company on Orbit is vetted. We ensure a safe and professional environment where students collaborate with legitimate businesses committed to mentorship and growth.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
  },
  {
    title: 'Secure Payments',
    desc: 'Get compensated fairly for your work. Our secure payment system holds funds in escrow until project milestones are met, guaranteeing that your hard work is rewarded timely and securely without hassle.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
];

export default function WhyUs() {
  return (
    <section className="why-us" id="why-us">
      <div className="container">
        <h2 className="why-us__heading">WHY US?</h2>
        <div className="why-us__grid">
          {cards.map((card, i) => (
            <div className="why-card" key={i} id={`card-${card.title.toLowerCase().replace(/\s/g, '-')}`}>
              <div className="why-card__icon">
                {card.icon}
              </div>
              <h3 className="why-card__title">{card.title}</h3>
              <p className="why-card__desc">{card.desc}</p>
              <button className="why-card__btn">Learn more</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
