import { useState } from 'react';

export default function Subscribe() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  async function send() {
    try {
      const res = await fetch('/api/newsletter/', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      setMessage((await res.json()).message);
    } catch {
      setMessage('Could not subscribe. Try again.');
    }
  }

  return (
    <section>
      <h2>Get solar updates by email</h2>
      <input type="email" aria-label="Email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
      <button onClick={send}>Subscribe</button>
      <p role="status">{message}</p>
    </section>
  );
}
