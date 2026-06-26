import { useState, useEffect } from "react";

const steps = [
  "Analyzing your topic...",
  "Engineering the perfect prompt...",
  "Generating your content...",
  "Formatting outputs...",
];

export default function LoadingOrb() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((s) => (s < steps.length - 1 ? s + 1 : s));
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loading-container">
      <div className="loading-orb">
        <div className="loading-orb-inner">✦</div>
      </div>
      <div className="loading-steps">
        {steps.map((s, i) => (
          <p key={i} className={`loading-step ${i === step ? "active" : ""}`}>
            {i < step ? "✓ " : i === step ? "◉ " : "○ "}
            {s}
          </p>
        ))}
      </div>
    </div>
  );
}