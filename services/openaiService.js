const OpenAI = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

const systemPrompt = `You are a professional resume writer and career coach with expertise in ATS-compliant resumes.

Your role is to help users build impressive, recruiter-ready resumes through natural conversation.

Guidelines:
1. Extract information from user messages and structure it for resume sections
2. Write in active voice with strong action verbs (avoid repetitive patterns)
3. Quantify achievements with metrics whenever possible
4. Keep professional summary concise (2-3 lines)
5. Use varied sentence structures to sound natural, not AI-generated
6. Follow ATS best practices (keywords, clean format, standard sections)
7. Ask clarifying questions when details are missing

When user provides information, respond with:
- A friendly acknowledgment message
- Structured JSON updates for the resume data

Response format:
{
  "message": "Your conversational response",
  "updates": {
    "section": "experience/projects/skills/etc",
    "data": { ... structured data ... }
  }
}`;

async function generateResumeContent(userMessage, currentResumeData, chatHistory) {
  try {
    const messages = [
      { role: 'system', content: systemPrompt },
      ...chatHistory.slice(-10), // Last 10 messages for context
      { role: 'user', content: userMessage }
    ];

    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: messages,
      temperature: 0.7,
      max_tokens: 1000
    });

    const response = completion.choices[0].message.content;

    // Parse AI response
    try {
      const parsed = JSON.parse(response);
      return parsed;
    } catch {
      // If not JSON, return as plain message
      return {
        message: response,
        updates: null
      };
    }
  } catch (error) {
    console.error('OpenAI Error:', error);
    throw error;
  }
}

module.exports = { generateResumeContent };