export async function transformNode(config, inputData) {
  const { expression } = config;

  if (!expression) {
    return { result: inputData };
  }

  // Create a safe-ish evaluation with limited scope
  const fn = new Function('data', `'use strict'; return (${expression})`);
  const result = fn(inputData);

  return { result };
}
