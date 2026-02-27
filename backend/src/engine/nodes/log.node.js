export async function logNode(config, inputData) {
  const { message = 'Log entry' } = config;

  const resolvedMessage = message.replace(
    /\{\{(\w+(?:\.\w+)*)\}\}/g,
    (_, path) => {
      return path.split('.').reduce((obj, key) => obj?.[key], inputData) ?? '';
    }
  );

  console.log(`[AutoPilot Log] ${resolvedMessage}`);

  return {
    message: resolvedMessage,
    timestamp: new Date().toISOString(),
    data: inputData,
  };
}
