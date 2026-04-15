function isValidInput(input) {
  return input !== null && input !== undefined && input.length > 0;
}

module.exports = isValidInput;