const dotenv = require('dotenv');
const { GoogleGenerativeAI } = require('@google/generative-ai');

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;
const model = genAI ? genAI.getGenerativeModel({ model: 'gemini-3.5-flash-lite' }) : null;

function normalizePriority(data = {}) {
  const priority = typeof data.priority === 'string' ? data.priority.trim() : '';

  return {
    priority: ['High', 'Medium', 'Low'].includes(priority) ? priority : 'Low',
    reason: typeof data.reason === 'string' ? data.reason : '',
  };
}

async function prioritizeOpportunity(opportunity, matchData) {
  if (!opportunity || !matchData) {
    throw new Error('Opportunity and matchData are required.');
  }

  if (!model) {
    throw new Error('GEMINI_API_KEY is not configured.');
  }

  try {
    const prompt = `Evaluate the urgency and importance of this opportunity for the student.
Return ONLY valid JSON with exactly these keys:
- priority
- reason
Rules:
- priority must be one of: "High", "Medium", or "Low"
- reason must be a short string explanation.
- Prioritize opportunities with strong student matches and closer deadlines.
- Treat eligibility as an important factor.
- Use only the information present in the provided data.
- Do not invent any missing information.
- Do not include markdown fences or extra text.

Opportunity data:
${JSON.stringify(opportunity, null, 2)}

Match data:
${JSON.stringify(matchData, null, 2)}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    const cleanText = text.replace(/^```json\s*|^```\s*|\s*```$/gi, '').trim();

    const parsed = JSON.parse(cleanText);
    return normalizePriority(parsed);
  } catch (error) {
    const message = error && error.message ? error.message : 'Unknown error while prioritizing opportunity.';
    throw new Error(`Failed to prioritize opportunity with Gemini: ${message}`);
  }
}

module.exports = {
  prioritizeOpportunity,
};
