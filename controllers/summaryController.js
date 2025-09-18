const Summary = require("../models/summary");

const postSummary = async (req, res) => {
  try {
    const { originalText, summarizedText } = req.body;

    const newSummary = await Summary.create({
      userId: req.user.userId,
      originalText,
      summarizedText,
    });

    res.status(200).json({ message: "summary saved successfully", newSummary });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getSummary = async (req, res) => {
  try {
    const summaries = await Summary.findAll({
      where: { userId: req.user.userId },
      order: [["createdAt", "DESC"]],
    });

    res.json(summaries);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteSummary = async (req, res) => {
  try {
    const deleted = await Summary.destroy({
      where: { id: req.params.id, userId: req.user.userId },
    });

    if (!deleted) return res.status(404).json({ message: "summary not found" });

    res.status(200).json({ message: "summary deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { postSummary, getSummary, deleteSummary };
