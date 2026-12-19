'use client';

import { useState } from 'react';

type Message = { role: 'assistant' | 'user'; text: string };

const suggestions = ['Explore our five businesses', 'I need AI automation', 'I need signage or fabrication', 'Discuss a project'];

export default function AdxBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', text: "Hello. I'm ADX Bot, your ADXverse guide. I can help you explore our businesses and find the right team for your requirement." },
  ]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);

  async function send(value = input) {
    const question = value.trim();
    if (!question || busy) return;
    setInput('');
    setMessages((old) => [...old, { role: 'user', text: question }]);
    setBusy(true);
    try {
      const response = await fetch('/api/bot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: question }),
      });
      const data = await response.json();
      setMessages((old) => [...old, { role: 'assistant', text: data.reply ?? 'I could not process that request. Please contact our team.' }]);
    } catch {
      setMessages((old) => [...old, { role: 'assistant', text: 'I’m having trouble connecting. Please use the contact page to reach our team.' }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="adx-bot">
      {open && <section className="adx-bot__panel" aria-label="ADX Bot conversation">
        <header className="adx-bot__head"><div><strong>ADX Bot</strong><span>ADXverse digital assistant</span></div><button onClick={() => setOpen(false)} aria-label="Close ADX Bot">×</button></header>
        <div className="adx-bot__messages" aria-live="polite">
          {messages.map((message, index) => <div className={`adx-bot__message adx-bot__message--${message.role}`} key={index}>{message.text}</div>)}
          {busy && <div className="adx-bot__typing">Thinking…</div>}
        </div>
        {messages.length === 1 && <div className="adx-bot__suggestions">{suggestions.map((item) => <button key={item} onClick={() => send(item)}>{item}</button>)}</div>}
        <form className="adx-bot__form" onSubmit={(event) => { event.preventDefault(); void send(); }}>
          <label className="sr-only" htmlFor="adx-bot-input">Message ADX Bot</label><input id="adx-bot-input" value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask ADX Bot…" maxLength={1200} />
          <button disabled={busy || !input.trim()} aria-label="Send message">↗</button>
        </form>
        <p className="adx-bot__disclaimer">AI assistant · Please don't share sensitive information.</p>
      </section>}
      <button className="adx-bot__launcher" onClick={() => setOpen((value) => !value)} aria-expanded={open}><span className="adx-bot__spark">✳</span>{open ? 'Close' : 'Ask ADX Bot'}</button>
    </div>
  );
}
