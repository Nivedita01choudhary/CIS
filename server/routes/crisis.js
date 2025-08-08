const express = require('express');
const router = express.Router();
const OpenAI = require('openai');

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// Crisis assessment endpoint
router.post('/assess', async (req, res) => {
  try {
    const { message, userId } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const systemPrompt = `You are a crisis intervention specialist. Your role is to:
1. Assess the level of crisis and risk
2. Provide immediate emotional support
3. Offer appropriate resources and guidance
4. Escalate to human intervention if necessary

Risk levels:
- LOW: General stress, mild anxiety
- MEDIUM: Moderate distress, some risk factors
- HIGH: Severe distress, immediate risk
- CRITICAL: Immediate danger, requires emergency response

Always respond with empathy and care. If you detect CRITICAL risk, immediately provide emergency contact information.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: message }
      ],
      max_tokens: 500,
      temperature: 0.7
    });

    const response = completion.choices[0].message.content;
    
    // Basic risk assessment based on keywords
    let riskLevel = 'LOW';
    const criticalKeywords = ['suicide', 'kill myself', 'end it all', 'want to die', 'hurt myself'];
    const highKeywords = ['hopeless', 'worthless', 'no reason to live', 'can\'t take it anymore'];
    const mediumKeywords = ['depressed', 'anxious', 'overwhelmed', 'stressed'];

    const lowerMessage = message.toLowerCase();
    
    if (criticalKeywords.some(keyword => lowerMessage.includes(keyword))) {
      riskLevel = 'CRITICAL';
    } else if (highKeywords.some(keyword => lowerMessage.includes(keyword))) {
      riskLevel = 'HIGH';
    } else if (mediumKeywords.some(keyword => lowerMessage.includes(keyword))) {
      riskLevel = 'MEDIUM';
    }

    res.json({
      response,
      riskLevel,
      timestamp: new Date().toISOString(),
      userId
    });

  } catch (error) {
    console.error('Crisis assessment error:', error);
    res.status(500).json({ 
      error: 'Failed to assess crisis situation',
      message: 'Please try again or contact emergency services if you need immediate help.'
    });
  }
});

// Emergency resources endpoint
router.get('/resources', (req, res) => {
  const resources = {
    emergency: {
      nationalSuicidePrevention: {
        name: 'National Suicide Prevention Lifeline',
        phone: '988',
        description: '24/7 free and confidential support'
      },
      crisisTextLine: {
        name: 'Crisis Text Line',
        text: 'HOME to 741741',
        description: 'Text-based crisis support'
      },
      emergencyServices: {
        name: 'Emergency Services',
        phone: '911',
        description: 'For immediate life-threatening situations'
      }
    },
    support: {
      mentalHealthAmerica: {
        name: 'Mental Health America',
        website: 'https://www.mhanational.org/',
        description: 'Mental health resources and support'
      },
      nami: {
        name: 'NAMI HelpLine',
        phone: '1-800-950-NAMI',
        description: 'National Alliance on Mental Illness support'
      }
    }
  };

  res.json(resources);
});

// Safety plan creation
router.post('/safety-plan', async (req, res) => {
  try {
    const { userId, triggers, copingStrategies, supportContacts } = req.body;

    // In a real application, you would save this to a database
    const safetyPlan = {
      userId,
      triggers: triggers || [],
      copingStrategies: copingStrategies || [],
      supportContacts: supportContacts || [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    res.json({
      message: 'Safety plan created successfully',
      safetyPlan
    });

  } catch (error) {
    console.error('Safety plan creation error:', error);
    res.status(500).json({ error: 'Failed to create safety plan' });
  }
});

module.exports = router; 