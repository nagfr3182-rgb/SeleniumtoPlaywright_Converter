# User Guide

This guide helps you make the most out of the Selenium to Playwright Code Converter.

---

## Workspace Layout

The application features a clean, responsive 3-column dashboard designed for seamless migrations:

1. **Sidebar Panel (Left)**: Stores your history of conversions. You can bookmark conversions, delete them, or click on a card to instantly load it back into the workspace.
2. **Main Workspace (Center)**: Features a dual Monaco Code Editor layout.
   - **Left / Top Editor**: Paste, upload, or drag-and-drop your Selenium test script.
   - **Right / Bottom Editor**: Displays the converted Playwright output. You can download the code or format/beautify it.
3. **Analysis & Metrics (Bottom)**: Displays conversion accuracy, AI confidence, element complexity level, warnings (unsupported elements), and a step-by-step code conversion review.

---

## How to Convert Scripts

1. **Select Languages**:
   - In the controls toolbar, set the **Source Language** (e.g. Selenium Java).
   - Set the **Target Language** (e.g. Playwright TypeScript).
2. **Input Code**:
   - Drag and drop your `.java`, `.py`, `.cs`, or `.txt` file directly onto the editor.
   - Or click the **Upload** button to choose a file.
   - Or click the **Paste** button to insert code from your clipboard.
3. **Execute Conversion**:
   - Click **Convert Code**.
   - If a Gemini API Key is configured, the application will use AI to perform the conversion.
   - If no key is set, the application will use the fallback translation engine.
4. **Export Converted Code**:
   - Click the **Download** button to export the output file with the correct extension (`.ts`, `.js`, or `.py`).
   - Click the **Copy** icon in the header to save code to your clipboard.

---

## Advanced Settings & Configurations

To supply a custom Gemini API Key:
1. Click the **Settings** gear icon in the header.
2. Enter your `GEMINI_API_KEY` in the input field.
3. Click **Save Changes**. The key will be cached locally in your browser storage and synced securely to the backend SQLite settings table.
