import Anthropic from '@anthropic-ai/sdk';
import { SYSTEM_PROMPT, TEMPERATURE, buildUserPrompt } from '@/prompts/custom-prompt';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
});

export interface HumanizeResult {
  humanizedText: string;
  originalWordCount: number;
  humanizedWordCount: number;
}

export async function humanizeText(text: string): Promise<HumanizeResult> {
  const wordCount = text.trim().split(/\s+/).length;

  const message = await anthropic.messages.create({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: Math.min(Math.max(wordCount * 4, 512), 4096),
    temperature: TEMPERATURE,
    system: [
      {
        type: 'text',
        text: SYSTEM_PROMPT,
        cache_control: { type: 'ephemeral', ttl: '1h' }, // 1-hour cache para prompt fijo
      },
    ],
    messages: [
      {
        role: 'user',
        content: buildUserPrompt(text),
      },
    ],
  } as any);

  const humanizedText =
    message.content[0].type === 'text' ? message.content[0].text.trim() : '';

  if (!humanizedText) {
    throw new Error('No se pudo humanizar el texto');
  }

  const originalWordCount = wordCount;
  const humanizedWordCount = humanizedText.trim().split(/\s+/).length;

  return {
    humanizedText,
    originalWordCount,
    humanizedWordCount,
  };
}

export { anthropic };
