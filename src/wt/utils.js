import  path from 'path';
import {fileURLToPath} from 'url';
import {access} from 'node:fs/promises';

export const ERROR_MESSAGE = 'FS operation failed';

const __fileName = fileURLToPath(import.meta.url);
const SRC = path.resolve(path.dirname(__fileName, '..'));

export const resolvePath = (...args) => path.resolve(SRC, ...args);

export const checkIfFIleExistThrowError = async (FILE_PATH, message) => {
  await access(FILE_PATH);
  throw new Error(message);
}
