import type { Metadata } from "next";
import Link from "next/link";
import { IconArrowLeft } from "@tabler/icons-react";

export const metadata: Metadata = {
  title: "Beyond Grounding — Worked Example · Charlotte Wu",
  description:
    "A step-by-step walkthrough of how Beyond Grounding retrieves, translates and formally verifies a regulatory answer.",
};

/*
 * ─── Walkthrough content ────────────────────────────────────────────────
 * Everything rendered below lives in this one object. To replace the
 * placeholder with a real example from the dissertation evaluation set:
 * swap the question, clauses, answer, logic lines and verdict — then set
 * `illustrative` to false to remove the banner.
 */
const EXAMPLE = {
  illustrative: true,
  question:
    "Must an e-money institution safeguard funds it receives in exchange for e-money — and does the obligation still apply to funds received for unrelated payment services?",
  retrievalNote:
    "Hybrid retrieval (BM25 + dense embeddings in FAISS) finds the clauses that look relevant, then the regulation graph pulls in what those clauses depend on: definitions, exceptions and cross-references.",
  clauses: [
    {
      ref: "Reg. 20(1)",
      title: "Safeguarding obligation",
      how: "matched by retrieval",
      howKind: "matched",
      snippet:
        "An institution must safeguard funds that have been received in exchange for electronic money that has been issued.",
    },
    {
      ref: "Reg. 2(1)",
      title: "“relevant funds”",
      how: "added via definition edge",
      howKind: "definition",
      snippet:
        "“Relevant funds” include funds received in exchange for electronic money and funds received for the execution of payment transactions.",
    },
    {
      ref: "Reg. 20(5)",
      title: "mixed funds",
      how: "added via exception edge",
      howKind: "exception",
      snippet:
        "Where only a portion of the funds is to be used for payment transactions, the safeguarding requirement applies to that portion only.",
    },
  ],
  answerBefore: "Yes — ",
  answerClaim:
    "funds received in exchange for issued e-money are relevant funds and must be safeguarded",
  answerAfter:
    "; where an amount is mixed, only the portion attributable to payment transactions falls under the requirement.",
  logic: [
    { text: "; rules — from Reg. 20(1), Reg. 2(1)", color: "comment" },
    { text: "∀f · exchanged_for_emoney(f) → relevant(f)", color: "gold" },
    { text: "∀f · relevant(f) → safeguard(f)", color: "gold" },
    { text: "; facts — from the question", color: "comment" },
    { text: "exchanged_for_emoney(customer_funds)", color: "teal" },
    { text: "; claim under test", color: "comment" },
    { text: "⊢ safeguard(customer_funds)", color: "plain" },
  ],
  verdict: "supported" as "supported" | "contradicted" | "unknown",
  verdictExplanation:
    "Z3 derives the claim from the translated rules, so the answer carries a supported verdict and the clauses above as its evidence. If a needed definition had not been retrieved, the result would be unknown, and the system would say so instead of guessing. A claim inconsistent with the rules would be marked contradicted.",
};

const logicColor = {
  comment: "text-[#8E9299]",
  gold: "text-[#C8A13E]",
  teal: "text-[#2BC5C5]",
  plain: "text-[#EDF6F4]",
} as const;

const howChip = {
  matched: "border-[#19B5B5]/50 bg-[#19B5B5]/10 text-[#0E8B8B]",
  definition: "border-[#C8A13E]/50 bg-[#C8A13E]/10 text-[#8A6E25]",
  exception: "border-[#E25C5C]/50 bg-[#E25C5C]/10 text-[#C04848]",
} as const;

const VERDICTS = [
  { id: "supported", label: "✓ supported", active: "border-[#19B5B5] text-[#0E8B8B]" },
  { id: "contradicted", label: "✗ contradicted", active: "border-[#E25C5C] text-[#C04848]" },
  { id: "unknown", label: "? unknown", active: "border-[#8E9299] text-[#6E7278]" },
] as const;

export default function BeyondGroundingDemo() {
  return (
    <div className="mx-auto min-h-screen max-w-3xl px-6 sm:px-10">
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between bg-background">
        <div className="min-w-0 truncate font-mono text-sm text-muted-foreground">
          <Link href="/" className="link text-[hsl(var(--highlight))]">
            ~
          </Link>
          <span className="mx-2 text-foreground/40">/</span>
          <Link href="/#projects" className="link">
            projects
          </Link>
          <span className="mx-2 text-foreground/40">/</span>
          <Link href="/projects/beyond-grounding/" className="link">
            beyond-grounding
          </Link>
          <span className="mx-2 text-foreground/40">/</span>
          <span className="text-[hsl(var(--highlight))]">demo</span>
          <span className="breadcrumb-cursor ml-1 inline-block text-[hsl(var(--highlight))]">
            _
          </span>
        </div>
      </header>

      <main className="pb-24 pt-8">
        <h1 className="title text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
          How an answer gets verified
        </h1>
        <p className="mt-3 text-sm italic text-muted-foreground">
          Beyond Grounding: Verified Regulatory QA
        </p>

        {EXAMPLE.illustrative && (
          <div className="mt-6 rounded-md border border-[#C8A13E]/60 bg-[#F7EFD9]/60 p-4 text-sm leading-relaxed text-foreground/80">
            <span className="font-semibold">Illustrative example.</span> The
            steps below mirror the real pipeline, but the question, clauses and
            logic shown here are not output from the
            actual system or the text of any real regulation.
          </div>
        )}

        <ol className="relative ml-3 mt-12 border-l border-border">
          {/* ── Step 1: question ── */}
          <li className="relative pb-12 pl-8">
            <StepMarker n={1} />
            <h2 className="section-label mb-4">The question</h2>
            <div className="rounded-lg border border-border bg-card p-4 text-sm font-medium leading-relaxed sm:text-base">
              “{EXAMPLE.question}”
            </div>
          </li>

          {/* ── Step 2: retrieval ── */}
          <li className="relative pb-12 pl-8">
            <StepMarker n={2} />
            <h2 className="section-label mb-4">Retrieve the evidence</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {EXAMPLE.retrievalNote}
            </p>
            <div className="mt-4 flex flex-col gap-3">
              {EXAMPLE.clauses.map((c) => (
                <div
                  key={c.ref}
                  className="rounded-md border border-border bg-card p-4"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-medium text-foreground">
                      {c.ref}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {c.title}
                    </span>
                    <span
                      className={`ml-auto rounded border px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider ${howChip[c.howKind as keyof typeof howChip]}`}
                    >
                      {c.how}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {c.snippet}
                  </p>
                </div>
              ))}
            </div>
          </li>

          {/* ── Step 3: draft answer ── */}
          <li className="relative pb-12 pl-8">
            <StepMarker n={3} />
            <h2 className="section-label mb-4">Draft an answer, extract the claim</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              An LLM drafts an answer from the retrieved clauses. The
              highlighted span is the answer&apos;s main claim, the part that
              gets verified.
            </p>
            <div className="mt-4 rounded-lg border border-border bg-card p-4 text-sm leading-relaxed text-foreground/80 sm:text-base">
              {EXAMPLE.answerBefore}
              <span className="rounded bg-[#F3E3B5] px-1 py-0.5 text-foreground">
                {EXAMPLE.answerClaim}
              </span>
              {EXAMPLE.answerAfter}
            </div>
          </li>

          {/* ── Step 4: translate to logic ── */}
          <li className="relative pb-12 pl-8">
            <StepMarker n={4} />
            <h2 className="section-label mb-4">Translate to bounded logic</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              The retrieved rules, the question&apos;s facts and the claim are
              translated into bounded logic.
            </p>
            <div className="mt-4 overflow-x-auto rounded-lg bg-[#182530] p-5 font-mono text-[13px] leading-7 sm:text-sm">
              {EXAMPLE.logic.map((line, i) => (
                <div key={i} className={logicColor[line.color as keyof typeof logicColor]}>
                  {line.text}
                </div>
              ))}
            </div>
          </li>

          {/* ── Step 5: verdict ── */}
          <li className="relative pl-8">
            <StepMarker n={5} />
            <h2 className="section-label mb-4">Z3 returns a verdict</h2>
            <div className="flex flex-wrap items-center gap-2">
              {VERDICTS.map((v) => (
                <span
                  key={v.id}
                  className={`rounded-full border-2 bg-card px-4 py-1.5 font-mono text-sm font-medium ${
                    EXAMPLE.verdict === v.id
                      ? v.active
                      : "border-border text-muted-foreground/50"
                  }`}
                >
                  {v.label}
                </span>
              ))}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-foreground/80 sm:text-base">
              {EXAMPLE.verdictExplanation}
            </p>
          </li>
        </ol>

      </main>
    </div>
  );
}

function StepMarker({ n }: { n: number }) {
  return (
    <span className="absolute -left-[13px] top-0 flex size-6 items-center justify-center rounded-full border border-[hsl(var(--accent-soft))] bg-background font-mono text-xs text-muted-foreground">
      {n}
    </span>
  );
}
