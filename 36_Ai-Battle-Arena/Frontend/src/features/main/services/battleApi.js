import { EXAMPLE_BATTLES } from '../data/sampleBattles.js'

/**
 * Backend API endpoint configuration.
 * Set VITE_API_URL in your .env file (e.g. http://localhost:3000/api/battle)
 * to send live requests to your backend.
 */
const API_URL = import.meta.env.VITE_API_URL || ''

export function hasLiveBackend() {
  return Boolean(API_URL)
}

function buildFallbackBattle(problem) {
  const matched = EXAMPLE_BATTLES.find(
    (item) => item.data.problem.trim().toLowerCase() === problem.trim().toLowerCase(),
  )
  if (matched) {
    return { ...matched.data }
  }

  // Deterministic sample payload so custom prompts still preview the full UI without a backend
  return {
    problem: problem.trim(),
    solution_1: `### Structured Solution (Preview Mode)

Here is a concise outline addressing:

> ${problem.trim()}

1. **Clarify requirements:** Define inputs, edge cases, and expected latency or accuracy constraints.
2. **Core implementation:** Keep logic modular so each component is testable in isolation.
3. **Hardening:** Add explicit error handling, bounds checking, and structured logging.

\`\`\`js example.js
export async function handleTask(input) {
  if (!input) {
    throw new Error('Input is required');
  }
  return { status: 'ok', processed: input };
}
\`\`\``,
    solution_2: `### Alternative Approach (Preview Mode)

A direct, minimal take on:

> ${problem.trim()}

- Start with the simplest working version first.
- Measure bottlenecks before introducing caching or extra abstractions.
- Connect \`VITE_API_URL\` to receive live responses from both AI models and the judge.`,
    judge_recommendation: {
      solution_1_score: 8.6,
      solution_2_score: 7.4,
      solutions_reasoning: `## Preview Evaluation

**Sample data active** — configure \`VITE_API_URL\` in your environment to evaluate this prompt against your live backend.

- **Structure:** Model 1 scored higher for organizing requirements, implementation steps, and a runnable code example.
- **Conciseness:** Model 2 is easier to skim quickly but omits concrete code and error-handling guidance.`,
    },
  }
}

/**
 * Sends the user's question to the AI Battle Arena backend and returns:
 * {
 *   problem: string,
 *   solution_1: string,
 *   solution_2: string,
 *   judge_recommendation: {
 *     solution_1_score: number,
 *     solution_2_score: number,
 *     solutions_reasoning: string,
 *   }
 * }
 */
export async function runBattleRequest(problem) {
  const trimmed = problem.trim()
  if (!trimmed) {
    throw new Error('Please enter a question before running a battle.')
  }

  if (API_URL) {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ problem: trimmed }),
    })

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}.`)
    }

    const payload = await response.json()
    return {
      data: payload,
      isDemo: false,
    }
  }

  // Simulated short delay when running without a configured backend
  await new Promise((resolve) => window.setTimeout(resolve, 650))
  return {
    data: buildFallbackBattle(trimmed),
    isDemo: true,
  }
}
