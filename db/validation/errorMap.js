export const err404 = "DNE";
export const errBadInteger = "BadInt";
export const errNoBody = "NoBody";
export const errMissingField = "MissingField";
export const SQL_MAX_INT = 2147483647;

export function createCustomError({ code = 500, message = "Borken" }) {
  const err = new Error(message);
  err.code = code;
  return err;
}

const errorMap = new Map();

errorMap.set(
  err404,
  createCustomError({ code: 404, message: "No matching value found!" })
);
errorMap.set(
  errBadInteger,
  createCustomError({
    code: 400,
    message: `Number must be a positive integer under ${SQL_MAX_INT}`,
  })
);
errorMap.set(
  errNoBody,
  createCustomError({ code: 400, message: "Body is missing" })
);
errorMap.set(
  errMissingField,
  createCustomError({ code: 400, message: "Required field missing" })
);
export default errorMap;

export function isValidNumber(num) {
  return Number.isInteger(+num) && +num > 0 && +num <= SQL_MAX_INT;
}
