const PUBLIC_IMPORTS = {
  "validation": ["requiredText", "requiredNumber", "requiredArray", "optionalEmail", "optionalNonNegativeNumber"],
  "date": ["formatDateDisplay", "parseDateValue"],
  "number": ["formatNumberDisplay", "formatYuanDisplay", "formatKiloYuanDisplay"],
  "phone": ["splitPhone", "joinPhone"],
  "months": ["splitMonths", "combineMonths"],
  "component-defaults": ["resolveShuoDefault", "getShuoComponentDefaults"]
};

export { PUBLIC_IMPORTS as P };
