exports.createUserRole = (text) => {
  if (text.includes(" ")) {
    return text
      .split(" ")
      .map((word) => word.toUpperCase())
      .join("_");
  } else {
    return text.toUpperCase();
  }
};
