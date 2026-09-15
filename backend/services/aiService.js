const dotenv = require('dotenv');
const { GoogleGenerativeAI } = require('@google/generative-ai');

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;
const model = genAI ? genAI.getGenerativeModel({ model: 'gemini-3.5-flash-lite' }) : null;

function normalizeOpportunity(data = {}) {
  return {
    title: data.title ?? null,
    type: data.type ?? null,
    description: data.description ?? null,
    organization: data.organization ?? null,
    deadline: data.deadline ?? null,
    eligibility: Array.isArray(data.eligibility)
      ? data.eligibility.map((item) => String(item)).filter((item) => item.trim() !== '')
      : [],
    skills: Array.isArray(data.skills)
      ? data.skills.map((item) => String(item)).filter((item) => item.trim() !== '')
      : [],
    link: data.link ?? null,
  };
}

async function extractOpportunity(rawText) {
  if (!rawText || !String(rawText).trim()) {
    return normalizeOpportunity({
      title: null,
      type: null,
      description: null,
      organization: null,
      deadline: null,
      eligibility: [],
      skills: [],
      link: null,
    });
  }

  if (!model) {
    throw new Error('GEMINI_API_KEY is not configured.');
  }

  try {
    const prompt = `Extract structured opportunity information from the text below.
Return ONLY valid JSON with no markdown fences or extra text.
Use exactly these keys:
- title
- type
- description
- organization
- deadline
- eligibility
- skills
- link
Rules:
- eligibility and skills must be arrays of strings.
- Use null for any information that is not available in the text.
- Extract only information present in the provided text.
- Do not invent or infer missing facts.
- Ensure the output is valid JSON.

Text to analyze:
${String(rawText)}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    const cleanText = text.replace(/^```json\s*|^```\s*|\s*```$/gi, '').trim();

    const parsed = JSON.parse(cleanText);
    return normalizeOpportunity(parsed);
  } catch (error) {
    const message = error && error.message ? error.message : 'Unknown error while extracting opportunity data.';
    throw new Error(`Failed to extract opportunity data from Gemini: ${message}`);
  }
}

module.exports = {
  extractOpportunity,
};
