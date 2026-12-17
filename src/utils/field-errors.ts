export type FieldErrors<Field extends string> = Partial<Record<Field, string>>;

function isEmptyError(message: string) {
  return message.includes("should not be empty");
}

export function splitFieldErrors<Field extends string>(
  messages: string[],
  labels: Record<Field, string>,
) {
  const fieldErrors: FieldErrors<Field> = {};
  const otherErrors: string[] = [];

  const ordered = [...messages].sort(
    (a, b) => Number(isEmptyError(b)) - Number(isEmptyError(a)),
  );

  for (const message of ordered) {
    const firstWord = message.split(" ")[0].toLowerCase();
    const field = (Object.keys(labels) as Field[]).find(
      (key) =>
        key.toLowerCase() === firstWord ||
        labels[key].toLowerCase() === firstWord,
    );

    if (!field) {
      otherErrors.push(message);
    } else if (!fieldErrors[field]) {
      fieldErrors[field] = labels[field] + message.slice(firstWord.length);
    }
  }

  return { fieldErrors, otherErrors };
}
