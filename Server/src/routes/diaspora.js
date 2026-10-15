const express = require('express');
const { z } = require('zod');
const { asyncHandler } = require('../middleware/errorHandler');
const { strictLimiter } = require('../middleware/rateLimiter');
const { handleDiasporaSubmission } = require('../lib/email');

const router = express.Router();

const diasporaSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(5).max(20),
  country: z.string().trim().min(2).max(100),
  profession: z.string().trim().max(150).optional(),
  ageBracket: z.string().trim().min(1).max(50).optional(),
  giveBack: z.array(z.string()).optional(),
  about: z.array(z.string()).optional(),
  hopes: z.array(z.string()).optional(),
  interest: z.string().trim().min(1).max(100).optional(),
  message: z.string().trim().min(5).max(5000),
});

router.post('/', strictLimiter, asyncHandler(async (req, res) => {
  const parsed = diasporaSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      success: false,
      message: parsed.error.issues[0].message,
      code: 'VALIDATION_ERROR',
    });
  }
  const { submission } = await handleDiasporaSubmission(parsed.data);
  res.status(200).json({
    success: true,
    message: 'Application submitted successfully',
    data: { id: submission.id },
  });
}));

module.exports = router;