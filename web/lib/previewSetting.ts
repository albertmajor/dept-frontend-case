/** Change to `false` to turn the hover trailer off without using the console. */
export const TRAILER_PREVIEW_BY_DEFAULT = true;

const KEY = "trailer-preview";

export function setPreview(on: boolean) {
  try {
    window.localStorage.setItem(KEY, on ? "on" : "off");
  } catch {
    // Storage is blocked: the default stays.
  }
}

export function previewEnabled(): boolean {
  try {
    const choice = window.localStorage.getItem(KEY);
    return choice ? choice === "on" : TRAILER_PREVIEW_BY_DEFAULT;
  } catch {
    return TRAILER_PREVIEW_BY_DEFAULT;
  }
}
