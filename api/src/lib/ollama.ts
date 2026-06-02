interface OllamaResponse {
  response?: string;
  message?: string;
  error?: string;
}

interface ChatMessage {
  role: string;
  content: string;
}

const OLLAMA_URL = process.env.OLLAMA_URL || 'http://ollama:11434';
const TIMEOUT = 300_000;

async function fetchWithTimeout(url: string, options: RequestInit, timeoutMs: number): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    throw error;
  }
}

export async function generate(model: string, prompt: string, options?: object): Promise<string> {
  try {
    const response = await fetchWithTimeout(
      `${OLLAMA_URL}/api/generate`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model,
          prompt,
          stream: false,
          ...options,
        }),
      },
      TIMEOUT
    );

    if (!response.ok) {
      throw new Error(`Ollama error: ${response.statusText}`);
    }

    const data = (await response.json()) as OllamaResponse;
    return data.response || '';
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error('Ollama request timeout (5m) - model may not be loaded or system is slow');
    }
    throw error;
  }
}

export async function chat(model: string, messages: ChatMessage[]): Promise<string> {
  try {
    const response = await fetchWithTimeout(
      `${OLLAMA_URL}/api/chat`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model,
          messages,
          stream: false,
        }),
      },
      TIMEOUT
    );

    if (!response.ok) {
      throw new Error(`Ollama error: ${response.statusText}`);
    }

    const data = (await response.json()) as OllamaResponse;
    return data.message || '';
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error('Ollama request timeout (90s) - model may not be loaded or system is slow');
    }
    throw error;
  }
}

export async function analyzeImage(model: string, prompt: string, imageBase64: string): Promise<string> {
  try {
    const response = await fetchWithTimeout(
      `${OLLAMA_URL}/api/generate`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model,
          prompt,
          images: [imageBase64],
          stream: false,
        }),
      },
      TIMEOUT
    );

    if (!response.ok) {
      throw new Error(`Ollama error: ${response.statusText}`);
    }

    const data = (await response.json()) as OllamaResponse;
    return data.response || '';
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error('Ollama request timeout (90s) - model may not be loaded or system is slow');
    }
    throw error;
  }
}

export async function listModels(): Promise<string[]> {
  try {
    const response = await fetchWithTimeout(
      `${OLLAMA_URL}/api/tags`,
      {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      },
      TIMEOUT
    );

    if (!response.ok) {
      throw new Error(`Ollama error: ${response.statusText}`);
    }

    const data = await response.json() as { models?: Array<{ name: string }> };
    return (data.models || []).map((m) => m.name);
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error('Ollama request timeout (90s)');
    }
    throw error;
  }
}

export async function isModelLoaded(model: string): Promise<boolean> {
  try {
    const models = await listModels();
    return models.includes(model);
  } catch {
    return false;
  }
}
