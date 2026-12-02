import { useState } from "react";
import { Copy, Lock } from "lucide-react";

import CodeBlock from "../test/CodeBlock";
import Button from "../ui/Button";
import { useToast } from "../../context/ToastContext";
import { isDesign, isTalk } from "../../lib/practice";
import type { PracticeItemDetail } from "../../lib/types";

function List({ title, points }: { title: string; points: string[] }) {
  return (
    <section className="flex flex-col gap-2">
      <h3 className="text-sm font-semibold">{title}</h3>
      <ul className="flex list-disc flex-col gap-1.5 pl-5 text-sm text-muted">
        {points.map((point, index) => (
          <li key={index}>{point}</li>
        ))}
      </ul>
    </section>
  );
}

// the ticks of the self-check list are kept on this device only
function readTicks(key: string): number[] {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(saved) ? saved.filter((value): value is number => typeof value === "number") : [];
  } catch {
    return [];
  }
}

// "Model answer": locked until he passes or has tried twice (the server sends it only then).
export default function ModelTab({ item }: { item: PracticeItemDetail }) {
  const { showToast } = useToast();
  const storageKey = `practice-ticks-${item.id}`;
  const [ticks, setTicks] = useState<number[]>(() => readTicks(storageKey));

  const model = item.model;
  const design = isDesign(item.partId);
  const talk = isTalk(item.partId);

  if (!model) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-line px-6 py-12 text-center">
        <Lock size={28} className="text-muted" aria-hidden="true" />
        <p className="text-sm font-medium">The model answer is locked</p>
        <p className="max-w-md text-sm text-muted">
          It opens when your explanation scores 85% or more, or after your second try. Tries so far: {item.progress.attempts}.
        </p>
      </div>
    );
  }

  function toggle(index: number) {
    const next = ticks.includes(index) ? ticks.filter((value) => value !== index) : [...ticks, index];
    setTicks(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // storage is blocked: the ticks only last until the page is closed
    }
  }

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(model?.code ?? "");
      showToast("Copied");
    } catch {
      showToast("Could not copy. Select the code and copy it.", "error");
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <section className="flex flex-col gap-2 rounded-xl border border-line bg-panel p-4">
        <h3 className="text-sm font-semibold">How I would say it</h3>
        <p className="text-sm text-muted">{model.spoken}</p>
      </section>

      {model.code && (
        <section className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-semibold">{design ? "Diagram" : "Model solution"}</h3>
            <Button variant="secondary" size="sm" onClick={copyCode}>
              <Copy size={14} aria-hidden="true" />
              Copy
            </Button>
          </div>
          <CodeBlock code={model.code} label={model.codeLabel ?? "One file, plain React"} lineNumbers={!design} />
        </section>
      )}

      <List title={talk ? "The key facts" : design ? "The deep dive" : "How it works"} points={model.explanation} />
      <List title={design ? "Common mistakes and limits to state if asked" : "Common mistakes"} points={model.commonMistakes} />

      <section className="flex flex-col gap-2">
        <h3 className="text-sm font-semibold">Follow-up questions</h3>
        <div className="flex flex-col gap-2">
          {model.followUps.map((followUp) => (
            <details key={followUp.question} className="rounded-xl border border-line bg-panel px-4 py-3">
              <summary className="cursor-pointer text-sm font-medium focus-visible:outline-2 focus-visible:outline-accent">
                {followUp.question}
              </summary>
              <p className="mt-2 text-sm text-muted">{followUp.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-2">
        <h3 className="text-sm font-semibold">{design || talk ? "Check your own answer" : "Check your own solution"}</h3>
        <ul className="flex flex-col gap-2">
          {model.selfCheck.map((question, index) => (
            <li key={question}>
              <label className="flex items-start gap-2 text-sm text-muted">
                <input type="checkbox" checked={ticks.includes(index)} onChange={() => toggle(index)} className="mt-1" />
                {question}
              </label>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
