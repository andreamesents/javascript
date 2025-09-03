function isGreaterThen10(param) {
  if (typeof param === "number") {
    return param > 10;
  }
  return false;
}
console.log(isGreaterThen10(11));