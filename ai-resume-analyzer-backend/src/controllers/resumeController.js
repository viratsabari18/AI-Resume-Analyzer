const fs = require("fs");
const parsePDF = require("../utils/pdfParser");
const analyzeWithGemini = require("../services/aiService");

const analyzeResume = async (req, res) => {
  try {
    const filePath = req.file.path;

    // Extract text from PDF
    const resumeText = await parsePDF(filePath);

    // Call AI
    const aiResponse = await analyzeWithGemini(resumeText);

    let parsedData;

    try {
      const cleanText = aiResponse
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

      parsedData = JSON.parse(cleanText);
    } catch (error) {
      console.error("Parsing Error:", error);

      return res.status(500).json({
        success: false,
        message: "AI parsing failed",
        raw: aiResponse,
      });
    }

    // Delete uploaded file
    fs.unlinkSync(filePath);

    res.json({
      success: true,
      data: parsedData,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

module.exports = { analyzeResume };