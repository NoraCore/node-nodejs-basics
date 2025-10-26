import fs from 'fs';
import {createGzip} from 'zlib';
import {pipeline} from 'stream/promises';
import {resolvePath} from "./utils.js";


/**
 * compress.js - implement function that compresses file fileToCompress.txt
 * to archive.gz using zlib and Streams API
 * @returns {Promise<void>}
 */
const compress = async () => {
  const src = resolvePath('files', 'fileToCompress.txt');
  const dest = resolvePath('files', 'archive.gz');
  await pipeline(
    fs.createReadStream(src),
    createGzip(),
    fs.createWriteStream(dest)
  );
};

await compress();
