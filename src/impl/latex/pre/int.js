/**
 * 积分预处理器
 */

export default function (input) {
  return input.replace(
    /\\(i+)nt(\b|[^a-zA-Z])/g,
    (_match, sign, suffix) => `\\int ${sign.length}${suffix}`,
  );
}
