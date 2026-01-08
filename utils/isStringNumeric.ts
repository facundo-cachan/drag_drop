export const isStringNumeric = (str: string): boolean => {
  if (!str || typeof str !== "string" || str.trim() === "") {
    return false;
  }

  const num = Number.parseFloat(str);

  return !Number.isNaN(num);
};
