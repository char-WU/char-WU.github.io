export default function About() {
  return (
    <div className="space-y-4 text-sm leading-relaxed text-foreground/80 sm:text-base">
      <p>
        I&apos;m Charlotte. I recently completed my{" "}
        <span className="font-medium text-foreground">
          MSc in Computer Science
        </span>{" "}
        at The University of Edinburgh, graduating with Merit. Before that, I
        did a double major in Computer Science and Statistics at the
        University of Auckland.
      </p>
      <p>
        My focus is{" "}
        <span className="font-medium text-foreground">machine learning</span>
        , particularly{" "}
        <span className="font-medium text-foreground">NLP</span> and{" "}
        <span className="font-medium text-foreground">
          retrieval-augmented systems
        </span>
        . My dissertation,{" "}
        <span className="font-medium text-foreground">
          Beyond Grounding: Verified Regulatory Question Answering
        </span>
        , built a RAG pipeline for UK payments and e-money regulations that
        goes a step beyond citing sources: it translates retrieved rules and
        answer claims into bounded logic and uses Z3 to check whether each
        answer is actually supported by the clauses it cites.
      </p>
      <p>
        My statistics background keeps me asking what the numbers actually
        mean, a useful instinct in modern ML, where so much of the work
        depends on trusting opaque scores.
      </p>
    </div>
  );
}
