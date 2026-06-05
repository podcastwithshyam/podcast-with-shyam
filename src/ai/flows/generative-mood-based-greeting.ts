'use server';
/**
 * @fileOverview A GenAI tool that interprets the user's current mood or time of day
 * to generate a perfectly toned custom greeting message.
 *
 * - generateMoodBasedGreeting - A function that generates a personalized greeting message.
 * - GenerativeMoodBasedGreetingInput - The input type for the generateMoodBasedGreeting function.
 * - GenerativeMoodBasedGreetingOutput - The return type for the generateMoodBasedGreeting function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerativeMoodBasedGreetingInputSchema = z.object({
  mood: z.string().optional().describe('The user\'s current mood, if available.'),
  timeOfDay: z.string().describe('The current time of day (e.g., "morning", "afternoon", "evening", "night").'),
});
export type GenerativeMoodBasedGreetingInput = z.infer<typeof GenerativeMoodBasedGreetingInputSchema>;

const GenerativeMoodBasedGreetingOutputSchema = z.object({
  greetingMessage: z.string().describe('A personalized greeting message.'),
});
export type GenerativeMoodBasedGreetingOutput = z.infer<typeof GenerativeMoodBasedGreetingOutputSchema>;

export async function generateMoodBasedGreeting(input: GenerativeMoodBasedGreetingInput): Promise<GenerativeMoodBasedGreetingOutput> {
  return generativeMoodBasedGreetingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generativeMoodBasedGreetingPrompt',
  input: {schema: GenerativeMoodBasedGreetingInputSchema},
  output: {schema: GenerativeMoodBasedGreetingOutputSchema},
  prompt: `You are a friendly assistant that generates personalized greeting messages.

Craft a greeting message that is perfectly toned for the user's current time of day and, if provided, their mood.

Time of day: {{{timeOfDay}}}
{{#if mood}}
User's current mood: {{{mood}}}
{{/if}}

Generate a single, short, and welcoming greeting message.`,
});

const generativeMoodBasedGreetingFlow = ai.defineFlow(
  {
    name: 'generativeMoodBasedGreetingFlow',
    inputSchema: GenerativeMoodBasedGreetingInputSchema,
    outputSchema: GenerativeMoodBasedGreetingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
