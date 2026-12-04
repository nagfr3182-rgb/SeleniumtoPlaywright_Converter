# API Documentation

The backend exposes a JSON REST API for code conversions and workspace history management.

---

## 1. Convert Code

- **Endpoint**: `POST /api/convert`
- **Content-Type**: `application/json`
- **Request Body**:
  ```json
  {
    "source_code": "import org.openqa.selenium...",
    "source_lang": "Selenium Java",
    "target_lang": "Playwright TypeScript",
    "api_key": "optional-custom-gemini-key"
  }
  ```
- **Response**:
  ```json
  {
    "id": 42,
    "target_code": "import { test } from '@playwright/test'...",
    "explanation": "### Changes\n1. Converted By.id...",
    "summary": "Converted login test.",
    "accuracy_score": 0.95,
    "confidence_score": 0.9,
    "complexity_score": 3,
    "warnings": []
  }
  ```

---

## 2. Conversion History

### Fetch All
- **Endpoint**: `GET /api/history`
- **Response**: List of conversion objects.

### Delete Record
- **Endpoint**: `DELETE /api/history/:id`
- **Response**: `{ "message": "Conversion record deleted successfully." }`

### Toggle Bookmarked/Favorite Status
- **Endpoint**: `POST /api/history/:id/favorite`
- **Response**: `{ "is_favorite": true }`

---

## 3. Settings

### Save Setting
- **Endpoint**: `POST /api/settings`
- **Request Body**:
  ```json
  {
    "key": "theme",
    "value": "dark"
  }
  ```

### Get Setting
- **Endpoint**: `GET /api/settings/:key`
- **Response**:
  ```json
  {
    "key": "theme",
    "value": "dark"
  }
  ```
