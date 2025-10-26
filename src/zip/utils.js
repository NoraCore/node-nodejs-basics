import path from 'path';
import {fileURLToPath} from 'url';

const __fileName = fileURLToPath(import.meta.url);
const SRC = path.resolve(path.dirname(__fileName, '..'));
  export const resolvePath = (...args) => path.resolve(SRC, ...args);
