import { access, writeFile } from 'node:fs/promises';
import { checkIfFIleExistThrowError, ERROR_MESSAGE, resolvePath } from "./utils.js";

/**
 * create.js - implement function that creates new file "fresh.txt" with content
 * "I am fresh and young" inside the "files" folder
 * if file already exists Error with message "FS operation failed" must be thrown
 * @returns {Promise<void>}
 */
const create = async () => {
  const FILE_NAME = 'fresh.txt';
  const SUBPATH_NAME = 'files';
  const FILE_PATH = resolvePath(SUBPATH_NAME, FILE_NAME);
  const text = 'I am fresh and young';

  try {
    await checkIfFIleExistThrowError(FILE_PATH, ERROR_MESSAGE);
  } catch (err) {
    if (err.code !== 'ENOENT') throw err;
    await writeFile(FILE_PATH, text, {encoding: 'utf8'});
  }
};

await create();
