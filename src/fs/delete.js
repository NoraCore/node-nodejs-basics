import { access, unlink } from 'node:fs/promises';
import { ERROR_MESSAGE, resolvePath } from "./utils.js";

/**
 * delete.js - implement function that deletes file "fileToRemove.txt"
 * if there's no file "fileToRemove.txt" Error with message "FS operation failed" must be thrown
 * @returns {Promise<void>}
 */
const remove = async () => {
  try {
    const target = resolvePath('files', 'fileToRemove.txt');
    await access(target);
    await unlink(target);
  } catch (err){
    if (err.code === 'ENOENT') throw new Error(ERROR_MESSAGE);
    else throw err;
  }
};

await remove();
