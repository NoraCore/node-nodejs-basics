/**
 * args.js - implement function that parses command line arguments
 * given in format --propName value --prop2Name value2,
 * you don't need to validate it and prints them to the console in the format
 * propName is value, prop2Name is value2
 */
const parseArgs = () => {
  let argv = process.argv.slice(2)
  const res = [];
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg.startsWith('--')) {
      const name = arg.slice(2);
      const value = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : true;
      if (value !== true) i++;
      res.push(`${name} is ${value}`);
    }
  }
  console.log(res.join(', '));
};

parseArgs();
