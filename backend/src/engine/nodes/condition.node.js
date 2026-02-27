export async function conditionNode(config, inputData) {
  const { field, operator, value } = config;

  const fieldValue = field
    ? field.split('.').reduce((obj, key) => obj?.[key], inputData)
    : undefined;

  let result = false;

  switch (operator) {
    case 'equals':
      result = String(fieldValue) === String(value);
      break;
    case 'not_equals':
      result = String(fieldValue) !== String(value);
      break;
    case 'contains':
      result = String(fieldValue).includes(value);
      break;
    case 'greater_than':
      result = Number(fieldValue) > Number(value);
      break;
    case 'less_than':
      result = Number(fieldValue) < Number(value);
      break;
    case 'exists':
      result = fieldValue !== undefined && fieldValue !== null;
      break;
    case 'is_empty':
      result = !fieldValue || fieldValue === '';
      break;
    default:
      result = Boolean(fieldValue);
  }

  return { result, field, operator, value, fieldValue };
}
