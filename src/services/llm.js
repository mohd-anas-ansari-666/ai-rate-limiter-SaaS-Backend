export async function runLLM(prompt) {
  await new Promise((r) => setTimeout(r, 300)); // simulate latency

  return `🤖 AI Response:\n${prompt}\n\n(LLM simulated)`;
}
