"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

type Message = { role: "user" | "assistant"; content: string };

const suggestions = [
  "What did you build at RBC?",
  "Tell me about your education",
  "What projects have you worked on?",
  "What do you work on at DoorDash?",
];

export default function DigitalTwin() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [started, setStarted] = useState(false);
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, loading, error]);

  async function sendMessage(text: string) {
    const content = text.trim();
    if (!content || loading) return;
    if (!started) setStarted(true);

    const nextMessages: Message[] = [...messages, { role: "user", content }];
    setMessages(nextMessages);
    setDraft("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "The Digital Twin could not respond.");
      setMessages([...nextMessages, { role: "assistant", content: result.reply }]);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "The Digital Twin could not respond.");
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage(draft);
  }

  return (
    <section className="section twin" id="twin" aria-labelledby="twin-title">
      <div className="shell twin-grid">
        <div className="twin-intro" data-reveal>
          <p className="eyebrow"><span>04</span> Digital twin</p>
          <h2 id="twin-title" className="display">
            Ask me <em>anything</em> about my work.
          </h2>
          <p className="lede">
            A career Q&amp;A assistant grounded in my résumé. Curious about a system I built, a project, or what I studied?
            Start a conversation — it answers only from my real experience.
          </p>
          <ul className="twin-facts">
            <li><span>Grounded</span>Answers only from profile details</li>
            <li><span>Private</span>Nothing is stored on this site</li>
            <li><span>Model</span>ERNIE 5.5 Flash via OpenRouter</li>
          </ul>
        </div>

        <div className="twin-window glow" data-reveal style={{ "--d": 1 } as React.CSSProperties}>
          <div className="twin-head">
            <span className="twin-avatar" aria-hidden="true">AJ</span>
            <div>
              <strong>Amitoz&apos;s Digital Twin</strong>
              <small><i aria-hidden="true" /> Online · profile-grounded</small>
            </div>
            <span className="twin-dots" aria-hidden="true"><i /><i /><i /></span>
          </div>

          {!started ? (
            <div className="twin-consent">
              <span className="twin-consent-mark" aria-hidden="true">✦</span>
              <h3>Before we chat</h3>
              <p>
                Your questions and a résumé-based profile summary are sent to OpenRouter and the inference provider for this free
                model. Please don&apos;t share private or sensitive information.
              </p>
              <button type="button" className="btn btn-primary" onClick={() => setStarted(true)}>
                Start a conversation <span aria-hidden="true">→</span>
              </button>
            </div>
          ) : (
            <>
              <div className="twin-messages" ref={scrollRef} aria-live="polite" aria-label="Chat messages">
                {messages.length === 0 && (
                  <div className="msg assistant">
                    <p>
                      Hi — I&apos;m Amitoz&apos;s digital twin. Ask me about my engineering work, projects, or education. I&apos;ll
                      stick to what&apos;s in my profile.
                    </p>
                  </div>
                )}
                {messages.map((message, index) => (
                  <div className={`msg ${message.role}`} key={`${message.role}-${index}`}>
                    <p>{message.content}</p>
                  </div>
                ))}
                {loading && (
                  <div className="msg assistant">
                    <p className="typing" aria-label="Thinking"><i /><i /><i /></p>
                  </div>
                )}
                {error && <div className="twin-error" role="alert">{error}</div>}
              </div>

              {messages.length === 0 && (
                <div className="twin-suggestions">
                  {suggestions.map((suggestion) => (
                    <button type="button" key={suggestion} onClick={() => void sendMessage(suggestion)} disabled={loading}>
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}

              <form className="twin-composer" onSubmit={handleSubmit}>
                <label className="sr-only" htmlFor="twin-question">Ask a question about Amitoz&apos;s background</label>
                <input
                  ref={inputRef}
                  id="twin-question"
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder="Ask about experience, projects, education…"
                  maxLength={2000}
                  disabled={loading}
                  autoComplete="off"
                />
                <button type="submit" aria-label="Send message" disabled={loading || !draft.trim()}>
                  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
              </form>
              <p className="twin-footnote">AI-generated · may make mistakes</p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
