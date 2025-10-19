import Resume from "../Models/ResumeModel.js";

export const addHackathon = async (req, res) => {
  try {
    const { title, organization, date, technology, achievement } = req.body;
    const userId = req.user._id;
    let resume = await Resume.findOne({ user: userId });
    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found. Please create a resume first.",
      });
    }
    const newProject = {
      title: title || "Hackathon Project",
      description: `Participated in ${organization || "a hackathon"} on ${date || "N/A"}.`,
      techStack: [...technology],
      link: "",
    };
    resume.projects.push(newProject);
    resume.summary+=`Participate in a hackathod at ${organization}. and ${achievement}.`
    await resume.save()
     res.json({
      success: true,
      message: "Hackathon added successfully and resume updated",
      resume,
    });
  } catch (error) {
    res.json({
        success : false,
        message : error.message
    })
  }
};


export const addCourse = async (req, res) => {
  try {
    const { courseName, platform, completionDate, certificateLink } = req.body;
    const userId = req.user._id
  
    let resume = await Resume.findOne({ user: userId });
    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found. Please create one first.",
      });
    }

    const newCourse = {
      courseName: courseName || "Unknown Course",
      platform: platform || "N/A",
      completionDate: completionDate || "N/A",
      certificateLink: certificateLink || "",
    };

    resume.courses.push(newCourse);

    await resume.save();

    res.json({
      success: true,
      message: "Course added successfully and resume updated",
      resume,
    });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};



