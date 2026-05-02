function towelSort(matrix) {
  if (!matrix) return [];
  return matrix.reduce((acc, cur, i) => {
    if (i % 2 === 0) {
      return [...acc, ...cur];
    }

    return [...acc, ...[...cur].reverse()];
  }, []);
}
module.exports = towelSort;
