// tests/strokeFiles.js
// Node kan ikke hente filer med fetch('file:…'). Testene leser de pakkede strekene rett fra disken.
import fs from 'node:fs';
globalThis.__PP_STROKES__ = async (name) => new Uint8Array(fs.readFileSync(new URL(`../core/${name}.bin`, import.meta.url)));
