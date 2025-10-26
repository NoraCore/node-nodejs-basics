import fs from 'fs';
import { pipeline } from 'stream/promises';
import {resolvePath} from "./utils.js";

/**
 * read.js - implement function that reads file fileToRead.txt content using Readable Stream
 * and prints it's content into process.stdout
 * @returns {Promise<void>}
 */
const read = async () => {
  const file = resolvePath('files', 'fileToRead.txt');
  await pipeline(
    fs.createReadStream(file),
    process.stdout
  );
};

await read();
