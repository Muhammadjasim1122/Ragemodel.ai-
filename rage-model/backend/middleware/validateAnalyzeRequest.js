// Middleware to validate analyze request
//Before request reaches controller → first check all required fields.
const validateAnalyzeRequest = (req, res, next) => {
  const { task_description, todays_update } = req.body;

  // Check if required fields exist
  if (!task_description || !todays_update) {
    return res.status(400).json({
      success: false,
      error: 'Missing required fields',
      details: {
        task_description: task_description ? 'provided' : 'missing',
        todays_update: todays_update ? 'provided' : 'missing',
      },
    });
  }

  // Check if fields are not empty strings
  if (typeof task_description !== 'string' || task_description.trim().length === 0) {
    return res.status(400).json({
      success: false,
      error: 'task_description must be a non-empty string',
    });
  }

  if (typeof todays_update !== 'string' || todays_update.trim().length === 0) {
    return res.status(400).json({
      success: false,
      error: 'todays_update must be a non-empty string',
    });
  }

  // Validate previous_updates if provided
  if (req.body.previous_updates) {
    if (!Array.isArray(req.body.previous_updates)) {
      return res.status(400).json({
        success: false,
        error: 'previous_updates must be an array',
      });
    }
  }

  next();
};

export default validateAnalyzeRequest;

