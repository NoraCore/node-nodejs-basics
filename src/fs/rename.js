import { checkIfFIleExistThrowError, ERROR_MESSAGE, resolvePath } from "./utils.js";
import { access, rename as renameFile } from 'node:fs/promises';

/**
 * rename.js - implement function that renames file "wrongFilename.txt"
 * to "properFilename" with extension ".md"
 * if there's no file "wrongFilename.txt" or "wrongFilename.txt" already exists
 * Error with message "FS operation failed" must be thrown
 * @returns {Promise<void>}
 */
const rename = async () => {
  const wrong_filepath = resolvePath('files', 'wrongFilename.txt');
  const proper_filepath = resolvePath('files', 'properFilename.md');

  try {
    await access(wrong_filepath);
  } catch (err) {
    if (err.code === 'ENOENT') throw new Error(ERROR_MESSAGE)
    else throw err;
  }

  try {
    await checkIfFIleExistThrowError(proper_filepath, ERROR_MESSAGE);
  } catch (err) {
    if (err.code === 'ENOENT') {
      await renameFile(wrong_filepath, proper_filepath);
    } else {
      throw err;
    }
  }
};

await rename();
