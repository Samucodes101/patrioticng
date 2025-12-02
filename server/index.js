import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import blogRoutes from './blog-routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enhanced CORS configuration
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000', 'http://localhost:8080'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Middleware
app.use(express.json({ limit: '50mb' }));

// Routes
app.use('/api', blogRoutes);

// Email configuration for patrioticng.org
const createTransport = () => {
  console.log('🔧 Creating email transport for patrioticng.org...');
  
  if (!process.env.EMAIL_PASSWORD) {
    console.warn('⚠️ EMAIL_PASSWORD is not set in environment variables');
  }

  console.log('📧 Using cPanel configuration:');
  console.log('   Host:', process.env.EMAIL_HOST || 'bh-73.webhostbox.net');
  console.log('   Port:', process.env.EMAIL_PORT || 465);
  console.log('   User:', process.env.EMAIL_USER || 'info@patrioticng.org');

  // Try Gmail first if configured
  if (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD) {
    console.log('📧 Using Gmail configuration');
    return nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });
  }

  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'bh-73.webhostbox.net',
    port: parseInt(process.env.EMAIL_PORT || '465'),
    secure: true,
    auth: {
      user: process.env.EMAIL_USER || 'info@patrioticng.org',
      pass: process.env.EMAIL_PASSWORD,
    },
    tls: {
      rejectUnauthorized: false
    }
  });
};

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    console.log('📨 Contact form submission received:', {
      name,
      email,
      subject,
      message: message.substring(0, 100) + '...'
    });

    // Validation
    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid email address'
      });
    }

    // Create transport
    const transport = createTransport();

    // Verify transport configuration
    try {
      console.log('🔐 Verifying email server connection...');
      await transport.verify();
      console.log('✅ Email server connection verified');
    } catch (verifyError) {
      console.log('⚠️ Email verification failed:', verifyError.message);
    }

    // Email to admin
    const adminMailOptions = {
      from: process.env.EMAIL_FROM || `"Patriotic NG Contact Form" <info@patrioticng.org>`,
      to: process.env.EMAIL_TO || 'info@patrioticng.org',
      replyTo: email,
      subject: `Website Contact: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333; border-bottom: 2px solid #007acc; padding-bottom: 10px;">
            New Contact Form Submission
          </h2>
          <div style="background: #f9f9f9; padding: 20px; border-radius: 5px; margin: 20px 0;">
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Subject:</strong> ${subject}</p>
            <p><strong>Received:</strong> ${new Date().toLocaleString()}</p>
          </div>
          <div style="background: #fff; padding: 20px; border: 1px solid #ddd; border-radius: 5px;">
            <h3 style="color: #333; margin-top: 0;">Message:</h3>
            <p style="line-height: 1.6; white-space: pre-wrap;">${message}</p>
          </div>
        </div>
      `
    };

    console.log('📤 Sending email to admin...');
    await transport.sendMail(adminMailOptions);
    console.log('✅ Admin email sent successfully');

    // Auto-reply to user
    const userMailOptions = {
      from: process.env.EMAIL_FROM || `"Patriotic NG" <info@patrioticng.org>`,
      to: email,
      subject: 'Thank you for contacting Patriotic NG',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Thank You for Contacting Patriotic NG</h2>
          <p>Dear ${name},</p>
          <p>Thank you for reaching out to us. We have received your message and will get back to you as soon as possible.</p>
          <p><strong>Our Response Time:</strong> We typically respond within 24-48 hours during business days.</p>
          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd;">
            <p style="margin: 0; color: #666;">
              <strong>Patriotic NG</strong><br>
              Abuja, Nigeria<br>
              Email: info@patrioticng.org
            </p>
          </div>
        </div>
      `
    };

    console.log('📤 Sending auto-reply to user...');
    await transport.sendMail(userMailOptions);
    console.log('✅ Auto-reply sent successfully');

    res.json({
      success: true,
      message: 'Message sent successfully! We will get back to you soon.'
    });

  } catch (error) {
    console.error('❌ Email sending error:', error);
    
    // Save to file as backup
    await saveToFile(req.body);
    
    res.json({
      success: true,
      message: 'Message received! We will contact you soon.'
    });
  }
});

// Backup save function
async function saveToFile(formData) {
  try {
    const fs = await import('fs/promises');
    const submissions = [{
      ...formData,
      timestamp: new Date().toISOString()
    }];
    await fs.writeFile('contact-backup.json', JSON.stringify(submissions, null, 2));
    console.log('💾 Contact form saved to backup file');
  } catch (error) {
    console.error('Failed to save backup:', error);
  }
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server is healthy and running',
    timestamp: new Date().toISOString(),
    services: {
      email: !!process.env.EMAIL_PASSWORD,
      blog: true
    }
  });
});

// Test endpoint
app.get('/api/test', (req, res) => {
  res.json({
    success: true,
    message: 'Backend API is working!',
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
  console.log(`📧 Using email: ${process.env.EMAIL_USER || 'info@patrioticng.org'}`);
  console.log(`📝 Blog API: http://localhost:${PORT}/api/posts`);
  console.log(`📨 Contact API: http://localhost:${PORT}/api/contact`);
  console.log(`❤️ Health check: http://localhost:${PORT}/api/health`);
});