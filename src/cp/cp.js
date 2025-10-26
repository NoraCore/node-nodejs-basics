import { spawn } from 'child_process';
import {resolvePath} from "./utils.js";

/**
 * cp.js - implement function spawnChildProcess
 * that receives array of arguments args and creates child process from file script.js,
 * passing these args to it.
 * This function should create IPC-channel between stdin and stdout of master process and child process:
 * child process stdin should receive input from master process stdin
 * child process stdout should send data to master process stdout
 * @param args
 * @returns {Promise<void>}
 */
const spawnChildProcess = async (args) => {
  const script = resolvePath('files', 'script.js'); // ensure exists in same dir
  const child = spawn('node', [script, ...args], { stdio: ['pipe', 'pipe', 'inherit'] });

  // pipe master stdin to child stdin
  process.stdin.pipe(child.stdin);
  // pipe child stdout to master stdout
  child.stdout.pipe(process.stdout);

  child.on('error', (err) => {
    console.error('Child process error', err);
  });

  child.on('exit', (code) => {
    // unpipe to allow process exit smoothly
    try { process.stdin.unpipe(child.stdin); } catch {}
    console.log(`Child exited with ${code}`);
  });
};

// Put your arguments in function call to test this functionality
spawnChildProcess( ["oneArg", "secondArg", "and some more"]);
