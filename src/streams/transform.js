import { Transform } from 'stream';
import { pipeline } from 'stream/promises';
import {resolvePath} from "./utils.js";

/**
 * transform.js - implement function that reads data from process.stdin,
 * reverses text using Transform Stream and then writes it into process.stdout
 * @returns {Promise<void>}
 */
class ReverseTransform extends Transform {
  _transform(chunk, encoding, callback) {
    const str = chunk.toString();
    const reversed = str.split('').reverse().join('');
    this.push(reversed);
    callback();
  }
}

const transform = async () => {
  await pipeline(
    process.stdin,
    new ReverseTransform(),
    process.stdout
  );
};

await transform();
