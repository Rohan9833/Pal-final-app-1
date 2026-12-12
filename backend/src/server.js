import app from './app.js';
import {env} from './config/env.js';
import {connectDatabase} from './config/database.js';
let server;
async function start(){await connectDatabase();server=app.listen(env.port,()=>process.stdout.write(`Pal API listening on port ${env.port}\n`));}
async function shutdown(signal){process.stdout.write(`${signal}: shutting down\n`);if(server)server.close(()=>process.exit(0));else process.exit(0);}
process.on('SIGINT',()=>shutdown('SIGINT'));process.on('SIGTERM',()=>shutdown('SIGTERM'));
start().catch((error)=>{process.stderr.write(`Failed to start API: ${error.message}\n`);process.exit(1);});