// Shared handle to the active Lenis instance (null when native scrolling).
let lenis = null;
export const getLenis = () => lenis;
export const setLenis = (l) => { lenis = l; };
