export async function delayNode(config) {
  const { seconds = 1 } = config;
  const ms = Math.min(seconds * 1000, 30000); // Max 30 seconds
  await new Promise((resolve) => setTimeout(resolve, ms));
  return { delayed: ms / 1000, unit: 'seconds' };
}
