import { convertCode } from './converter';

describe('Converter Engine Fallback Logic', () => {
  it('should use fallback mock converter when no API key is specified', async () => {
    const sourceCode = `
      driver.get("https://google.com");
      driver.findElement(By.id("search")).click();
    `;
    const response = await convertCode(sourceCode, 'Selenium Java', 'Playwright TypeScript');

    expect(response.target_code).toContain('page.goto("https://google.com")');
    expect(response.target_code).toContain('page.locator("search").click()');
    expect(response.warnings.length).toBeGreaterThan(0);
    expect(response.warnings[0]).toContain('No GEMINI_API_KEY');
    expect(response.accuracy_score).toBe(0.5);
  });
});
