const axios = require("axios");
require("dotenv").config();

const officialEmail = "manya0569.be23@chitkara.edu.in";

// Health Check
exports.healthCheck = (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: officialEmail
  });
};

// Main POST Controller
exports.handlePost = async (req, res) => {
  try {
    const body = req.body;

    if (!body || Object.keys(body).length === 0) {
      return res.status(400).json({
        is_success: false,
        message: "Request body cannot be empty"
      });
    }

    const keys = Object.keys(body);

    if (keys.length !== 1) {
      return res.status(400).json({
        is_success: false,
        message: "Exactly one key is required"
      });
    }

    const allowedKeys = ["fibonacci", "prime", "lcm", "hcf", "AI"];
    const key = keys[0];

    if (!allowedKeys.includes(key)) {
      return res.status(400).json({
        is_success: false,
        message: "Invalid key provided"
      });
    }

    let result;

    // ================= FIBONACCI =================
    if (key === "fibonacci") {
      const n = body[key];

      if (typeof n !== "number" || n < 0) {
        return res.status(400).json({
          is_success: false,
          message: "Fibonacci input must be a non-negative number"
        });
      }

      let series = [];
      if (n >= 1) series.push(0);
      if (n >= 2) series.push(1);

      for (let i = 2; i < n; i++) {
        series.push(series[i - 1] + series[i - 2]);
      }

      result = series;
    }

    // ================= PRIME =================
    else if (key === "prime") {
      const arr = body[key];

      if (!Array.isArray(arr)) {
        return res.status(400).json({
          is_success: false,
          message: "Prime input must be an array"
        });
      }

      const isPrime = (num) => {
        if (typeof num !== "number" || num < 2) return false;
        for (let i = 2; i <= Math.sqrt(num); i++) {
          if (num % i === 0) return false;
        }
        return true;
      };

      result = arr.filter(isPrime);
    }

    // ================= HCF =================
    else if (key === "hcf") {
      const arr = body[key];

      if (!Array.isArray(arr) || arr.length === 0) {
        return res.status(400).json({
          is_success: false,
          message: "HCF input must be a non-empty array"
        });
      }

      const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
      result = arr.reduce((a, b) => gcd(a, b));
    }

    // ================= LCM =================
    else if (key === "lcm") {
      const arr = body[key];

      if (!Array.isArray(arr) || arr.length === 0) {
        return res.status(400).json({
          is_success: false,
          message: "LCM input must be a non-empty array"
        });
      }

      const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
      const lcmTwo = (a, b) => (a * b) / gcd(a, b);
      result = arr.reduce((a, b) => lcmTwo(a, b));
    }

    // ================= AI =================
    else if (key === "AI") {
      const question = body[key];

      if (typeof question !== "string" || question.trim() === "") {
        return res.status(400).json({
          is_success: false,
          message: "AI input must be a non-empty string"
        });
      }

      try {
       const response = await axios.post(
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro-latest:generateContent?key=${process.env.GEMINI_API_KEY}`,
          {
            contents: [
              {
                parts: [
                  {
                    text: `Answer in exactly ONE WORD only, no punctuation:\n${question}`
                  }
                ]
              }
            ]
          },
          {
            headers: {
              "Content-Type": "application/json"
            }
          }
        );

        let aiText =
          response.data.candidates[0].content.parts[0].text.trim();

        aiText = aiText.split(/\s+/)[0];
        aiText = aiText.replace(/[^a-zA-Z]/g, "");

        result = aiText;

      } catch (error) {
        console.log("AI Error Status:", error.response?.status);
        console.log("AI Error Data:", error.response?.data || error.message);

        return res.status(500).json({
          is_success: false,
          message: "AI service error"
        });
      }
    }

    // ================= SUCCESS RESPONSE =================
    res.status(200).json({
      is_success: true,
      official_email: officialEmail,
      data: result
    });

  } catch (error) {
    console.log("Server Error:", error.message);

    res.status(500).json({
      is_success: false,
      message: "Internal Server Error"
    });
  }
};
