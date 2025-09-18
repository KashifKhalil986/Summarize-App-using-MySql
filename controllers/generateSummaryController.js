const summarizeText = async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) {
      return res.status(400).json({ error: "Text is required" });
    }

    const response = await fetch(
      "https://router.huggingface.co/hf-inference/models/Falconsai/text_summarization",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ inputs: text }),
      }
    );
       if (response.status === 204) {
      return res.status(503).json({ error: "Model is loading, please retry." });
    }
 
    if (!response.ok) {
      return res.status(response.status).json({ error: "Failed to get summary" });
    }

    const data = await response.json();
    return res.json(data);
  } catch (error) {
    console.error("Summarization error:", error);
    res.status(500).json({ error: "Failed to summarize" });
  }
};

module.exports = summarizeText;
