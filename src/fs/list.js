import fs from 'node:fs/promises';
import { ERROR_MESSAGE, resolvePath } from "./utils.js";

/**
 * list.js - implement function that prints array of all filenames from files folder into console
 * if files folder doesn't exists Error with message "FS operation failed" must be thrown
 * @returns {Promise<void>}
 */
const list = async () => {
  const dir = resolvePath('files');
  try {
    await fs.access(dir);

    const entries = await fs.readdir(dir, { withFileTypes: true });
    const names = entries.filter(e => e.isFile()).map(e => e.name);
    console.log(names);
  } catch (err){
    if (err.code === 'ENOENT') throw new Error(ERROR_MESSAGE)
    else throw err;
  }
};

await list();
