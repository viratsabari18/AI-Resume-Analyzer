const axios = require("axios");

const analyzeWithGemini = async (resumeText) => {
  const prompt = `
You are a resume expert.

Analyze the resume and return JSON:

{
  "ats_score": number,
  "strengths": [],
  "weaknesses": [],
  "missing_skills": [],
  "improved_bullets": []
}

Resume:
${resumeText}
`;

const response = await axios.post(
  `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
  {
    contents: [
      {
        parts: [{ text: prompt }],
      },
    ],
  }
);

  const text = response.data.candidates[0].content.parts[0].text;

  return text;
};

module.exports = analyzeWithGemini;