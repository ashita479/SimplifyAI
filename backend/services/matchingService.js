const dotenv = require('dotenv');
const { GoogleGenerativeAI } = require('@google/generative-ai');

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;
const model = genAI ? genAI.getGenerativeModel({ model: 'gemini-3.5-flash-lite' }) : null;

function normalizeMatch(data = {}) {
  return {
    matchScore: Number.isFinite(Number(data.matchScore)) ? Math.min(100, Math.max(0, Number(data.matchScore))) : 0,
    reason: typeof data.reason === 'string' ? data.reason : '',
    matchedSkills: Array.isArray(data.matchedSkills)
      ? data.matchedSkills.map((item) => String(item)).filter((item) => item.trim() !== '')
      : [],
    missingSkills: Array.isArray(data.missingSkills)
      ? data.missingSkills.map((item) => String(item)).filter((item) => item.trim() !== '')
      : [],
  };
}

async function matchOpportunity(profile, opportunity) {
  if (!profile || !opportunity) {
    throw new Error('Profile and opportunity are required.');
  }

  if (!model) {
    throw new Error('GEMINI_API_KEY is not configured.');
  }

  try {
    const prompt = `Evaluate how well this opportunity matches the student profile.
Return ONLY valid JSON with exactly these keys:
- matchScore
- reason
- matchedSkills
- missingSkills
Rules:
- matchScore must be a number from 0 to 100.
- reason must be a short string explanation.
- matchedSkills and missingSkills must be arrays of strings.
- Consider the student's year, branch, skills, interests, and targetRoles.
- Consider the opportunity's type, eligibility, skills, and description.
- Only use information given in the provided profile and opportunity.
- Do not invent eligibility requirements or student information.
- Do not include markdown fences or extra text.

Student profile:
${JSON.stringify(profile, null, 2)}

Opportunity:
${JSON.stringify(opportunity, null, 2)}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    const cleanText = text.replace(/^```json\s*|^```\s*|\s*```$/gi, '').trim();

    const parsed = JSON.parse(cleanText);
    return normalizeMatch(parsed);
  } catch (error) {
    const message = error && error.message ? error.message : 'Unknown error while matching opportunity.';
    throw new Error(`Failed to match opportunity with Gemini: ${message}`);
  }
}

module.exports = {
  matchOpportunity,
};
