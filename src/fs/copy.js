import { access, cp } from 'node:fs/promises';
import { checkIfFIleExistThrowError, ERROR_MESSAGE, resolvePath } from './utils.js';

/**
 * copy.js - implement function that copies folder "files" files with all its content
 * into folder "files_copy" at the same level
 * if "files" folder doesn't exist or "files_copy" has already been created "Error"
 * with message "FS operation failed" must be thrown
 * @returns {Promise<void>}
 */
const copy = async () => {
  const files_folder = resolvePath('files')
  const files_folder_dest = resolvePath('files_copy')

  try {
    await access(files_folder);
    await checkIfFIleExistThrowError(files_folder_dest, ERROR_MESSAGE);
  } catch (e) {
    if (e.code === 'ENOENT') {
      try {
        await access(files_folder);
        await cp(files_folder, files_folder_dest, {recursive: true});
      } catch (err){
        if (err.code === 'ENOENT') throw new Error(ERROR_MESSAGE);
        else throw err;
      }
    }
    else {
      throw new Error(ERROR_MESSAGE);
    }
  }
};

await copy();
