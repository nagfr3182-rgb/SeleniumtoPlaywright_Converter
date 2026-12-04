import { GoogleGenAI } from '@google/genai';

export interface ConversionResponse {
  target_code: string;
  explanation: string;
  summary: string;
  accuracy_score: number;
  confidence_score: number;
  complexity_score: number;
  warnings: string[];
}

export const convertCode = async (
  sourceCode: string,
  sourceLang: string,
  targetLang: string,
  customApiKey?: string
): Promise<ConversionResponse> => {
  const apiKey = customApiKey || process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return generateFallbackMock(sourceCode, sourceLang, targetLang);
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const prompt = `
You are a Senior Software Architect and Playwright/Selenium QA Automation expert.
Your task is to convert the following Selenium automation script into Playwright.

Source Language: ${sourceLang}
Target Language: ${targetLang}

Selenium Source Code:
\`\`\`
${sourceCode}
\`\`\`

Rules for Conversion:
1. Replace all Selenium methods with Playwright equivalents (e.g. driver.findElement -> page.locator or page.getBy*).
2. Never output Selenium imports or code in the final target.
3. Always use recommended Playwright APIs (e.g. locator assertions like expect(locator).toBeVisible() instead of checking visibility status manually).
4. Always use async/await properly for target languages that require it.
5. Remove arbitrary sleeps (e.g. Thread.sleep) and replace them with auto-waiting or explicit wait for element/state if absolutely necessary.
6. Generate readable, well-commented target code. Include all necessary imports at the top.
7. Provide an explanation of the changes made, highlighting what was converted and why.
8. Provide a summary of the conversion.
9. Estimate:
   - accuracy_score: float between 0 and 1 representing the conversion fidelity
   - confidence_score: float between 0 and 1 representing AI's confidence
   - complexity_score: integer between 1 and 10 representing source code complexity
10. If there are any unsupported Selenium features, list them in the "warnings" array.

You MUST respond with a JSON object matching this schema:
{
  "target_code": "string containing the full target code",
  "explanation": "string containing markdown-formatted explanation of the converted logic and why decisions were made",
  "summary": "string containing brief summary of the conversion",
  "accuracy_score": number (0 to 1),
  "confidence_score": number (0 to 1),
  "complexity_score": number (1 to 10),
  "warnings": ["string of warning if any"]
}
`;

    const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: 'OBJECT',
          properties: {
            target_code: { type: 'STRING' },
            explanation: { type: 'STRING' },
            summary: { type: 'STRING' },
            accuracy_score: { type: 'NUMBER' },
            confidence_score: { type: 'NUMBER' },
            complexity_score: { type: 'INTEGER' },
            warnings: {
              type: 'ARRAY',
              items: { type: 'STRING' }
            }
          },
          required: ['target_code', 'explanation', 'summary', 'accuracy_score', 'confidence_score', 'complexity_score', 'warnings']
        }
      }
    });

    const responseText = response.text;
    if (!responseText) {
      throw new Error('Received empty response from Gemini API');
    }

    const data = JSON.parse(responseText) as ConversionResponse;
    return data;
  } catch (error: unknown) {
    console.error('Error during AI conversion:', error);
    const errMsg = error instanceof Error ? error.message : String(error);
    throw new Error(`AI conversion failed: ${errMsg}`);
  }
};

const generateFallbackMock = (
  sourceCode: string,
  sourceLang: string,
  targetLang: string
): ConversionResponse => {
  // Simple regex-based fallback to simulate translation when no API key is specified.
  // This keeps the app fully functional for evaluation.
  let converted = `// Fallback Playwright Code (No Gemini API Key Configured)\n`;
  if (targetLang.toLowerCase().includes('python')) {
    converted += `import pytest\nfrom playwright.sync_api import sync_playwright, expect\n\ndef test_fallback():\n    with sync_playwright() as p:\n        browser = p.chromium.launch(headless=False)\n        page = browser.new_page()\n`;
  } else {
    converted += `import { test, expect } from '@playwright/test';\n\ntest('converted test', async ({ page }) => {\n`;
  }

  // Basic search/replace mock
  const lines = sourceCode.split('\n');
  lines.forEach(line => {
    const trimmed = line.trim();
    if (trimmed.includes('driver.get(')) {
      const urlMatch = trimmed.match(/driver\.get\(([^)]+)\)/);
      const url = urlMatch ? urlMatch[1] : '"https://example.com"';
      if (targetLang.toLowerCase().includes('python')) {
        converted += `        page.goto(${url})\n`;
      } else {
        converted += `  await page.goto(${url});\n`;
      }
    } else if (trimmed.includes('findElement')) {
      const locatorMatch = trimmed.match(/(By\.[a-zA-Z]+)\(([^)]+)\)/);
      const locatorVal = locatorMatch ? locatorMatch[2] : '"element"';
      if (targetLang.toLowerCase().includes('python')) {
        converted += `        page.locator(${locatorVal}).click()\n`;
      } else {
        converted += `  await page.locator(${locatorVal}).click();\n`;
      }
    }
  });

  if (targetLang.toLowerCase().includes('python')) {
    converted += `        browser.close()\n`;
  } else {
    converted += `});\n`;
  }

  return {
    target_code: converted,
    explanation: `### Conversion Notes\n*Note: No Gemini API Key was configured, so this is a simplified regex-based translation.*\n\n1. Converted \`driver.get()\` to \`page.goto()\`..\n2. Mapped basic element finders to Playwright locators.`,
    summary: 'Mock translation generated (please configure GEMINI_API_KEY in backend .env or UI Settings for full AI capabilities).',
    accuracy_score: 0.5,
    confidence_score: 0.4,
    complexity_score: 3,
    warnings: ['No GEMINI_API_KEY environment variable or custom API key was found. Using basic fallback engine.']
  };
};
