import http from 'node:http';
import app from './app.js';
import env from './config/env.js';

const server = http.createServer(app);

server.listen(env.port, () => {
  console.log(`LinkUp API listening on port ${env.port} (${env.nodeEnv})`);
});