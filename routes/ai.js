const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { generateResumeContent } = require('../services/openaiService');
const ChatHistory = require('../models/ChatHistory');

// Chat with AI
router.post('/chat', auth, async (req, res) => {
  try {
    const { message, resumeData, resumeId } = req.body;

    // Save user message
    let chatHistory = await ChatHistory.findOne({
      userId: req.userId,
      resumeId: resumeId || null
    });

    if (!chatHistory) {
      chatHistory = new ChatHistory({
        userId: req.userId,
        resumeId: resumeId || null,
        messages: []
      });
    }

    chatHistory.messages.push({
      role: 'user',
      content: message
    });

    // Generate AI response
    const aiResponse = await generateResumeContent(message, resumeData, chatHistory.messages);

    // Save AI message
    chatHistory.messages.push({
      role: 'assistant',
      content: aiResponse.message
    });

    await chatHistory.save();

    res.json({
      message: aiResponse.message,
      updates: aiResponse.updates
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get Chat History
router.get('/chat/:resumeId', auth, async (req, res) => {
  try {
    const chatHistory = await ChatHistory.findOne({
      userId: req.userId,
      resumeId: req.params.resumeId
    });

    res.json(chatHistory || { messages: [] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;