// core/moved.js
// UrticaOpenDrawing sender gamle lenker og oppsett med sporede tegninger videre hit (core/moved.js der). Her er alle tegningene
// på plass, så ingenting er flyttet.
export const DRAWING_URL = './';
export const isMoved = () => false;
export const splitMoved = (preset) => ({ moved: null, rest: preset });
export const drawingLink = async () => DRAWING_URL;
