import { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <section className="newsletter" id="newsletter">
      <div className="container newsletter__inner">
        <h2 className="newsletter__title">
          Stay ahead and immerse yourself in a<br />world of project innovation
        </h2>
        <p className="newsletter__subtitle">
          By subscribing to Orbit, you will receive expectations of interesting
          <br />project opportunities delivered straight to your inbox.
        </p>
        <form className="newsletter__form" id="newsletter-form" onSubmit={handleSubmit}>
          <input
            type="email"
            className="newsletter__input"
            placeholder="Email Address"
            id="newsletter-email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button
            type="submit"
            className="newsletter__btn"
            id="subscribe-btn"
            style={subscribed ? { background: '#8b5cf6', color: '#fff' } : {}}
          >
            {subscribed ? '✓ Subscribed!' : 'Subscribe'}
          </button>
        </form>
      </div>
    </section>
  );
}
