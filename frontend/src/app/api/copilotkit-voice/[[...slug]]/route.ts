/**
 * ADDED (whole file): https://docs.copilotkit.ai/google-adk-js/voice
 *
 * The page's Backend section describes this route in prose only ("Create the route
 * file app/api/copilotkit-voice/[[...slug]]/route.ts ... a CopilotRuntime with a
 * transcriptionService ... createCopilotRuntimeHandler ... basePath
 * /api/copilotkit-voice") and shows NO code (banner: "Not available for ADK JS
 * yet"). This file follows that prose, using the "subclass TranscriptionService
 * and call your own client inside transcribeFile" option the page names, and
 * "create the service only when its API key is set".
 */
import {
  CopilotRuntime,
  TranscriptionService,
  createCopilotRuntimeHandler,
  type TranscribeFileOptions,
} from "@copilotkit/runtime/v2";
import OpenAI from "openai";

import { agents } from "@/copilotkit/agents";

class WhisperTranscriptionService extends TranscriptionService {
  constructor(private readonly client: OpenAI) {
    super();
  }
  async transcribeFile({ audioFile }: TranscribeFileOptions): Promise<string> {
    // Provider errors propagate unchanged, as the page asks.
    const res = await this.client.audio.transcriptions.create({ file: audioFile, model: "whisper-1" });
    return res.text;
  }
}

const runtime = new CopilotRuntime({
  agents,
  ...(process.env.OPENAI_API_KEY
    ? { transcriptionService: new WhisperTranscriptionService(new OpenAI({ apiKey: process.env.OPENAI_API_KEY })) }
    : {}),
});

const handler = createCopilotRuntimeHandler({
  runtime,
  basePath: "/api/copilotkit-voice",
});

export const GET = handler;
export const POST = handler;
