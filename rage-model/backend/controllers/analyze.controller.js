//This file receives the POST request from frontend and processes the AI logic.

import geminiService from '../services/gemini.service.js';

export const analyzeUpdate = async (req, res, next) => {
  try {
    const { task_description, todays_update, previous_updates } = req.body;

    // Validation
    if (!task_description || !todays_update) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: task_description and todays_update are required',
      });
    }

    // Call Gemini service
    const result = await geminiService.analyzeUpdate(
      task_description,
      todays_update,
      previous_updates || []
    );

    res.json({
      success: true,
      data: {
        task_description,
        todays_update,
        previous_updates: previous_updates || [],
        analysis: result.analysis,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    next(error);
  }
};

