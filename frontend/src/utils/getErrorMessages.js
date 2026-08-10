export default function getErrorMessages(error) {
  const data = error.response?.data;

  if (!data) {
    return ["Something went wrong..."];
  }

  if (typeof data === "string") {
    return ["Something went wrong..."];
  }

  if (typeof data.detail === "string") {
    return [data.detail];
  }

  if (typeof data === "object") {
    const messages = [];

    Object.values(data).forEach((value) => {
      if (Array.isArray(value)) {
        messages.push(...value);
      } else if (typeof value === "string") {
        messages.push(value);
      }
    });

    if (messages.length > 0) {
      return messages;
    }
  }

  return ["Something went wrong..."];
}
