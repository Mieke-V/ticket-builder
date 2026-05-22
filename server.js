// Load environment variables from .env into process.env
require('dotenv').config()

if (process.env.GEMINI_API_KEY) {
  console.log('✓ Gemini API key loaded from .env')
} else {
  console.error('✗ Gemini API key not found — check your .env file')
  process.exit(1)
}