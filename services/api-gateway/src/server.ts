import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import { createProxyMiddleware } from 'http-proxy-middleware';
import dotenv from 'dotenv';
import authRoutes from './routes/auth';
import { authenticateToken } from './middleware/auth';
import { errorHandler } from './middleware/error';
import { logger } from './utils/logger';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet());
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3100', 'http://localhost:3000'],
  credentials: true,
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.',
});

app.use(limiter);

// Logging
app.use(morgan('combined', { stream: { write: message => logger.info(message.trim()) } }));

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Auth routes (handled directly by gateway)
app.use('/api/auth', authRoutes);

// Service proxy configurations
const services = {
  hr: {
    target: process.env.HR_SERVICE_URL || 'http://localhost:3001',
    pathRewrite: { '^/api/hr': '' },
  },
  erp: {
    target: process.env.ERP_SERVICE_URL || 'http://localhost:3002',
    pathRewrite: { '^/api/erp': '' },
  },
  crm: {
    target: process.env.CRM_SERVICE_URL || 'http://localhost:3003',
    pathRewrite: { '^/api/crm': '' },
  },
  payroll: {
    target: process.env.PAYROLL_SERVICE_URL || 'http://localhost:3004',
    pathRewrite: { '^/api/payroll': '' },
  },
  letters: {
    target: process.env.LETTER_SERVICE_URL || 'http://localhost:3005',
    pathRewrite: { '^/api/letters': '' },
  },
};

// Setup proxies for microservices
Object.entries(services).forEach(([serviceName, config]) => {
  app.use(
    `/api/${serviceName}`,
    authenticateToken, // All service routes require authentication
    createProxyMiddleware({
      target: config.target,
      changeOrigin: true,
      pathRewrite: config.pathRewrite,
      onProxyReq: (proxyReq, req, res) => {
        // Add user context to proxied requests
        if ((req as any).user) {
          proxyReq.setHeader('X-User-Id', (req as any).user.userId);
          proxyReq.setHeader('X-User-Role', (req as any).user.role);
          proxyReq.setHeader('X-Organization-Id', (req as any).user.organizationId);
        }
      },
      onError: (err, req, res) => {
        logger.error(`Proxy error for ${serviceName}:`, err.message);
        (res as express.Response).status(503).json({
          success: false,
          error: 'Service temporarily unavailable',
        });
      },
    })
  );
});

// Error handling middleware
app.use(errorHandler);

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found',
  });
});

app.listen(PORT, () => {
  logger.info(`API Gateway running on port ${PORT}`);
  logger.info('Service proxies configured for:', Object.keys(services));
});

export default app;