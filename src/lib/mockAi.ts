const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

interface AnalysisInput {
  score: number;
  maxScore: number;
  accuracy: number;
  attempted: number;
  total: number;
  weakTopics: { topic: string; accuracy: number }[];
  incorrectCount: number;
  examName?: string;
}

interface StudyPlanInput {
  weakTopics: { topic: string; accuracy: number }[];
  examName?: string;
}

interface GeneratedQuestion {
  exam: string;
  section: string;
  topic: string;
  text: string;
  options: string[];
  correctOptionIndex: number;
}

export async function mockAnalyzeResults(input: AnalysisInput): Promise<string> {
  await delay(1400);

  const pct = Math.round((input.score / input.maxScore) * 100);
  const weakList =
    input.weakTopics.length > 0
      ? input.weakTopics.map((t) => `- **${t.topic}** (${t.accuracy}% accuracy)`).join('\n')
      : '- No major weak areas detected — focus on speed and revision.';

  return `## Overall performance

You scored **${input.score}/${input.maxScore}** (${pct}%) with **${input.accuracy}% accuracy** on ${input.attempted} attempted questions.

${
  input.incorrectCount > 0
    ? `You got **${input.incorrectCount} questions wrong**. Most mistakes appear to come from rushing through concepts rather than lack of exposure — typical at this stage of prep.`
    : 'Strong attempt — very few errors. Push for faster completion while keeping this accuracy.'
}

## Pattern in your mistakes

${
  input.weakTopics.length > 0
    ? `Your weakest topics this attempt:\n\n${weakList}\n\nThese topics share a common thread: **application-based questions** where the formula is known but the setup is missed. Re-read theory, then solve 10 mixed problems per topic without looking at solutions.`
    : 'Your section scores are balanced. Next step is timed sectional tests to build exam stamina.'
}

## Quick fixes for next attempt

1. **Mark & review** — Flag uncertain questions and revisit in the last 15 minutes instead of guessing early.
2. **Negative marking** — Skip questions where you can eliminate only one option; blind guesses cost −1 each.
3. **Section rotation** — Start with your strongest section to build confidence and bank easy marks first.`;
}

export async function mockStudyPlan(input: StudyPlanInput): Promise<string> {
  await delay(1100);

  const topics =
    input.weakTopics.length > 0
      ? input.weakTopics.slice(0, 3).map((t) => t.topic)
      : ['Core concepts', 'Mixed revision', 'Timed practice'];

  const exam = input.examName ?? 'your exam';

  return `## 7-day recovery plan for ${exam}

### Days 1–2: ${topics[0]}
- Revise key formulas and definitions (45 min)
- Solve 20 MCQs — untimed, check every solution
- Note *why* each wrong option is a distractor

### Days 3–4: ${topics[1] ?? topics[0]}
- One sectional mock (25 questions, timed)
- Re-attempt only the questions you got wrong
- Watch one short concept video or read notes for each missed topic

### Days 5–6: ${topics[2] ?? 'Mixed practice'}
- Two 30-minute mixed drills across weak sections
- Maintain an error log: topic → mistake type → fix

### Day 7: Full mock
- Take a full-length mock under exam conditions
- Target: **+5% accuracy** vs this attempt
- Review AI breakdown and repeat the cycle

---

**Daily time:** ~90 minutes · **Focus:** quality over quantity — 20 thoughtful questions beat 100 rushed ones.`;
}

export async function mockGenerateQuestion(input: {
  exam: string;
  section: string;
  topic: string;
}): Promise<GeneratedQuestion> {
  await delay(1600);

  const templates: Record<string, { text: string; options: string[]; correct: number }> = {
    Kinematics: {
      text: `A particle moves along a straight line with velocity v = 3t² − 2t m/s. What is its acceleration at t = 2 s?`,
      options: ['8 m/s²', '10 m/s²', '12 m/s²', '14 m/s²'],
      correct: 1,
    },
    'Organic Chemistry': {
      text: `Which reagent converts a primary alcohol to an aldehyde without over-oxidation to a carboxylic acid?`,
      options: ['KMnO₄ (aq)', 'PCC in CH₂Cl₂', 'Conc. H₂SO₄', 'LiAlH₄'],
      correct: 1,
    },
    Genetics: {
      text: `In a dihybrid cross (AaBb × AaBb), what fraction of offspring show both dominant traits (A_B_)?`,
      options: ['1/16', '3/16', '9/16', '12/16'],
      correct: 2,
    },
    Algebra: {
      text: `If the roots of x² − px + q = 0 are α and β, what is α + β?`,
      options: ['q', '−q', 'p', '−p'],
      correct: 2,
    },
    default: {
      text: `[${input.exam}] ${input.section} — ${input.topic}: Which of the following statements is most accurate for this topic?`,
      options: [
        'Statement A is correct under standard conditions',
        'Statement B follows from the defining equation',
        'Statement C is a common misconception',
        'Statement D applies only in edge cases',
      ],
      correct: 1,
    },
  };

  const tpl = templates[input.topic] ?? templates.default;

  return {
    exam: input.exam,
    section: input.section,
    topic: input.topic,
    text: tpl.text,
    options: tpl.options,
    correctOptionIndex: tpl.correct,
  };
}
