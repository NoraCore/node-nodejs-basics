import fs from 'node:fs';
import { createHash } from 'crypto';
import { pipeline } from 'stream/promises';
import path from 'path';
import {fileURLToPath} from 'url';

const __fileName = fileURLToPath(import.meta.url);
const SRC = path.resolve(path.dirname(__fileName, '..'));
const resolvePath = (...args) => path.resolve(SRC, ...args);

/**
 * calcHash.js - implement function that calculates SHA256 hash for file fileToCalculateHashFor.txt
 * and logs it into console as hex using Streams API
 * @returns {Promise<void>}
 */
const calculateHash = async () => {
  const file = resolvePath('files', 'fileToCalculateHashFor.txt')
  const hash = await createHash('sha256');
  try {
    await fs.promises.access(file)
    await pipeline(
      fs.createReadStream(file),
      async function* (source){
        for await (const chunk of source){
          hash.update(chunk);
          yield chunk;
        }
      }
    )
    console.log(hash.digest('hex'));
  } catch (error) {
    throw error;
  }
};

await calculateHash();
