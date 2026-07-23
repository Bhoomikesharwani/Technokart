import express from "express";
import User from "../models/User.js";
import Listing from "../models/Listing.js";
import groq from "../config/groq.js";
import { getRecommendations } from "../recommendation/recommendationEngine.js";

const router = express.Router();

router.get("/:userId", async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);

    if (!user) {
      return res.status(404).json({
        error: "User not found",
      });
    }

    const allProducts = await Listing.find();

    const recommendedProducts = getRecommendations(
      user,
      allProducts
    );

    const prompt = `
      A student named ${user.name || "Student"} is looking for products.

      Branch: ${user.branch || "Not specified"}
      Year: ${user.year || "Not specified"}
      Semester: ${user.semester || "Not specified"}

      Recommended products:
      ${
        recommendedProducts
          .map((p) => p.title)
          .join(", ")
      }

      Explain in 3 lines why these are useful.
    `;

    const completion =
      await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",

        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],

        max_tokens: 200,
      });

    const aiExplanation =
      completion.choices[0]?.message?.content || "";

    res.json({
      recommendedProducts,
      aiExplanation,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Something went wrong",
    });
  }
});

export default router;