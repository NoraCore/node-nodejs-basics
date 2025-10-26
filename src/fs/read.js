import fs from 'node:fs/promises';
import { ERROR_MESSAGE, resolvePath } from "./utils.js";

/**
 * read.js - implement function that prints content of the "fileToRead.txt" into console
 * if there's no file "fileToRead.txt" Error with message "FS operation failed" must be thrown
 * @returns {Promise<void>}
 */
const read = async () => {
  const target = resolvePath('files', 'fileToRead.txt');
  try {
    await fs.access(target);
    const content = await fs.readFile(target, 'utf8');
    console.log(content);
  } catch (err){
      if (err.code === 'ENOENT') throw new Error(ERROR_MESSAGE);
      else throw err;
  }
};

await read();
