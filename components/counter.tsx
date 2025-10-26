"use client";
import { useState, ChangeEvent } from "react";

interface CounterProps {
  initialCount?: number;
  initialStep?: number;
}

export default function Counter({
  initialCount = 0,
  initialStep = 1,
}: CounterProps) {
  const [count, setCount] = useState<number>(initialCount);
  const [step, setStep] = useState<number>(
    Math.max(1, Number.isFinite(initialStep) ? initialStep : 1)
  );

  const canDecrement = count - step >= 0;

  function handleStepChange(e: ChangeEvent<HTMLInputElement>) {
    const next = Number(e.target.value);
    setStep(Math.max(1, Number.isFinite(next) ? next : 1));
  }

  return (
    <div className="counter">
      <div className="row">
        <label htmlFor="step" className="label">
          Step
        </label>
        <input
          id="step"
          type="number"
          min={1}
          value={step}
          onChange={handleStepChange}
          className="input"
          aria-describedby="stepHelp"
        />
        <span id="stepHelp" className="help">
          How much to add/subtract (min 1)
        </span>
      </div>

      <div className="count" aria-live="polite" aria-atomic="true">
        Current Spirit Count: <strong>{count}</strong>
      </div>

      <div className="buttons">
        <button
          type="button"
          onClick={() => setCount((c) => c + step)}
          className="btn"
        >
          +{step}
        </button>

        <button
          type="button"
          onClick={() => canDecrement && setCount((c) => Math.max(0, c - step))}
          className="btn"
          disabled={!canDecrement}
          aria-disabled={!canDecrement}
        >
          -{step}
        </button>

        <button
          type="button"
          onClick={() => setCount(initialCount)}
          className="btn reset"
        >
          Reset
        </button>
      </div>
    </div>
  );
}