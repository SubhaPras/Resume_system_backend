import Resume from "../Models/ResumeModel.js";
import { GoogleGenerativeAI } from "@google/generative-ai";



export const createResume = async (req, res) => {
  try {
    const userId = req.user._id
    if(!userId) {
        res.json({
            success : false,
            message : "No User Id found"
        })
    }
    const existingResume = await Resume.findOne({ user: userId });
    if (existingResume) {
      return res.json({ success: false, message: "Resume already exists. Use update instead." });
    }

    const resume = await Resume.create({
      ...req.body,
      user: userId,
    });

    res.status(201).json({
      success: true,
      message: "Resume created successfully",
      resume,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


export const updateResume = async (req, res) => {
  try {
    const userId = req.user._id;

    if (!userId) {
      return res.json({
        success: false,
        message: "No User Id found",
      });
    }

    const updatedResume = await Resume.findOneAndUpdate(
      { user: userId },
      req.body,
      { new: true }
    );

    if (!updatedResume) {
      return res.json({
        success: false,
        message: "No resume found to update",
      });
    }

    res.json({
      success: true,
      message: "Resume updated successfully",
      resume: updatedResume,
    });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};



export const getResume = async (req, res) => {
  try {
    const userId = req.user._id
    if(!userId) {
        res.json({
            success : false,
            message : "No User Id found"
        })
    }
    const resume = await Resume.findOne({ user: userId });
    if (!resume){
      return res.json({ success: false, message: "Resume not found" });
    }
    res.json({ success: true, resume });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};


export const deleteResume = async (req, res) => {
  try {
    const userId = req.user._id
    if(!userId) {
        res.json({
            success : false,
            message : "No User Id found"
        })
    }
    await Resume.findOneAndDelete({ user: userId });
    res.json({ success: true, message: "Resume deleted successfully" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};


export const convertToATSResume = async (req, res) => {
  try {
    const { resumeData } = req.body;

    if (!resumeData) {
      return res.status(400).json({ success: false, message: "No resume data provided" });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

   
    const prompt = `
      You are an expert resume optimization system.
      Convert the following JSON-based resume into an ATS-friendly version.
      Ensure that:
      - It uses industry keywords for software development.
      - It removes unnecessary filler text.
      - It keeps structure clean and concise.
      - It follows ATS best practices (consistent section titles, bullet points, and keyword density).

      Input Resume (JSON):
      ${JSON.stringify(resumeData, null, 2)}

      Output strictly as structured JSON with sections: 
      {
        "summary": "...",
        "skills": [...],
        "experience": [...],
        "education": [...],
        "projects": [...],
        "achievements": [...],
        "keywords": [...]
      }
    `;

    const result = await model.generateContent(prompt);
    const response = result.response.text();

    
    let atsResume;
    try {
      atsResume = JSON.parse(response);
    } catch {
      
      atsResume = { rawOutput: response };
    }

    res.json({
      success: true,
      message: "Resume converted successfully",
      atsResume,
    });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};