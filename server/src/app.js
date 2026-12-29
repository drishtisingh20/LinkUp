import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';

import env from './config/env.js';
import corsOptions from './config/cors.js';
import healthRoutes from './routes/health.routes.js';

const app = express();

app.use(helmet());                       
app.use(cors(corsOptions));              
app.use(express.json({ limit: '1mb' })); 
app.use(cookieParser());                 

if (env.nodeEnv !== 'test') {
  app.use(morgan(env.nodeEnv === 'production' ? 'combined' : 'dev'));
}


app.use('/api/health', healthRoutes);

export default app;