import fs from 'fs';
import { createGunzip } from 'zlib';
import {pipeline} from 'stream/promises';
import {resolvePath} from "./utils.js";

/**
 * decompress.js - implement function that decompresses archive.gz back to the fileToCompress.txt
 * with same content as before compression using zlib and Streams API
 * @returns {Promise<void>}
 */
const decompress = async () => {
  const src = resolvePath('files', 'archive.gz');
  const dest = resolvePath('files',  'fileToCompress.txt'); // overwrite or recreate
  await pipeline(
    fs.createReadStream(src),
    createGunzip(),
    fs.createWriteStream(dest)
  );
};

await decompress();
