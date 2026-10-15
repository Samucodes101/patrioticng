const express = require('express');
const { asyncHandler } = require('../../middleware/errorHandler');
const { verifyToken } = require('../../middleware/auth');
const prisma = require('../../lib/prisma');
const { sendEmail, notifyTo, withLists, diasporaEmail } = require('../../lib/email');

const router = express.Router();
router.use(verifyToken);

// Every diaspora submission, newest first, for the admin list and Excel export
router.get('/diaspora', asyncHandler(async (req, res) => {
  const diasporas = await prisma.diasporaSubmission.findMany({
    orderBy: { createdAt: 'desc' },
  });

  res.status(200).json({
    success: true,
    data: diasporas.map(withLists),
  });
}));

router.get('/pending', asyncHandler(async (req, res) => {
  const [contacts, diasporas] = await Promise.all([
    prisma.contactSubmission.findMany({
      where: { emailSent: false },
      orderBy: { createdAt: 'asc' },
    }),
    prisma.diasporaSubmission.findMany({
      where: { emailSent: false },
      orderBy: { createdAt: 'asc' },
    }),
  ]);
  
  // Add type field to distinguish submission types, combine into single array
  const allSubmissions = [
    ...contacts.map(c => ({ ...c, type: 'contact' })),
    ...diasporas.map(d => ({ ...withLists(d), type: 'diaspora' })),
  ].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  
  res.status(200).json({
    success: true,
    data: allSubmissions,
  });
}));

router.post('/retry/:type/:id', asyncHandler(async (req, res) => {
  const { type, id } = req.params;
  
  if (type === 'contact') {
    const submission = await prisma.contactSubmission.findUnique({
      where: { id },
    });
    
    if (!submission) {
      return res.status(404).json({
        success: false,
        message: 'Submission not found',
        code: 'NOT_FOUND',
      });
    }
    
    const emailBody = `Name: ${submission.name}\nEmail: ${submission.email}\n\nMessage:\n${submission.message}`;
    const emailResult = await sendEmail(
      notifyTo(),
      `[Contact] ${submission.subject}`,
      emailBody
    );
    
    if (emailResult.success) {
      await prisma.contactSubmission.update({
        where: { id },
        data: { emailSent: true },
      });
    }
    
    res.status(200).json({
      success: emailResult.success,
      message: emailResult.success ? 'Email sent successfully' : 'Failed to send email',
    });
  } else if (type === 'diaspora') {
    const submission = await prisma.diasporaSubmission.findUnique({
      where: { id },
    });
    
    if (!submission) {
      return res.status(404).json({
        success: false,
        message: 'Submission not found',
        code: 'NOT_FOUND',
      });
    }
    
    const { subject, body } = diasporaEmail(submission);
    const emailResult = await sendEmail(notifyTo(), subject, body);
    
    if (emailResult.success) {
      await prisma.diasporaSubmission.update({
        where: { id },
        data: { emailSent: true },
      });
    }
    
    res.status(200).json({
      success: emailResult.success,
      message: emailResult.success ? 'Email sent successfully' : 'Failed to send email',
    });
  } else {
    res.status(400).json({
      success: false,
      message: 'Invalid submission type',
      code: 'VALIDATION_ERROR',
    });
  }
}));

module.exports = router;