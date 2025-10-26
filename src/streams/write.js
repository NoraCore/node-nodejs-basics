import fs from 'fs';
import {pipeline} from 'stream/promises';
import {resolvePath} from "./utils.js";

/**
 * write.js - implement function that writes process.stdin data into file fileToWrite.txt
 * content using Writable Stream
 * @returns {Promise<void>}
 */
const write = async () => {
  const out = resolvePath('files', 'fileToWrite.txt');
  await pipeline(
    process.stdin,
    fs.createWriteStream(out)
  );
};

await write();
