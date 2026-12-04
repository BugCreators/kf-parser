/** Resolve the renderer only when assembling a formula; parsing works without a DOM. */
export function getKf() {
  const kf = globalThis.kf ?? globalThis.window?.kf;
  if (!kf) {
    throw new Error('Load Kity Formula Render before assembling a formula.');
  }
  return kf;
}
