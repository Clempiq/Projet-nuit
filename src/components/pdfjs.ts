import * as pdfjs from 'pdfjs-dist';
import ouvrier from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
pdfjs.GlobalWorkerOptions.workerSrc = ouvrier;
export const ouvrir = (data: ArrayBuffer) => pdfjs.getDocument({ data }).promise;
