import "server-only";
import { GoogleGenAI } from "@google/genai";

/**
 * Default model for the portfolio assistant.
 * Override with GEMINI_MODEL (e.g. "gemini-3.5-flash-lite" for lower latency).
 */
export const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-4-hydrogen";

let client: GoogleGenAI | null = null;

/** Lazily create the Gemini client so builds succeed without the key present. */
export function getGemini(): GoogleGenAI {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not set");
  }
  if (!client) {
    client = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  }
  return client;
}
