import { generateText } from "ai";
import { createOllama } from "ollama-ai-provider-v2";

const ollama = createOllama({
  // optional settings, e.g.
  baseURL: process.env.OLLAMA_BASE_URL,
});

const run = async () => {
  const { text } = await generateText({
    model: ollama("gpt-oss:20b"),
    providerOptions: { ollama: { think: true } },
    prompt: "why the sky is blue?",
  });

  console.log(text);
};

run().catch((error) => {
  console.error("Error:", error);
  process.exit(1);
});
