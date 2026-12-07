/**
 * Genuine BnB product cut-outs (transparent webp, trimmed) used by the hero and showcase art.
 * Sources live in `/products` (originals); `public/products` holds the web versions.
 * Long items (pens, markers, highlighters) are all levelled horizontally, writing tip to the left
 * for the pens, so layouts can rotate them predictably.
 */
export type Cutout = { src: string; w: number; h: number; name: string };

const c = (file: string, w: number, h: number, name: string): Cutout => ({ src: `/products/${file}.webp`, w, h, name });

export const CUTOUTS = {
  notebookRedCar: c("notebook-red-car", 272, 362, "BnB spiral notebook — vintage car"),
  notebookGuitar: c("notebook-guitar", 660, 900, "BnB spiral notebook — guitar"),
  notebookFlowers: c("notebook-flowers", 280, 352, "BnB spiral notebook — flowers"),
  penPelikan: c("pen-pelikan-white", 1100, 111, "Pelikan ballpoint pen"),
  penHiMaster: c("pen-hi-master-gel", 1100, 115, "Hi-Master gel pen"),
  pencilCamlin: c("pencil-camlin-klick-pro", 1100, 113, "Camlin Klick Pro mechanical pencil"),
  eraserPelikan: c("eraser-pelikan-al30", 1100, 807, "Pelikan AL 30 eraser"),
  markerBlack: c("marker-flexmarker-black", 1100, 180, "Flexoffice FlexMARKER permanent marker — black"),
  markerBlue: c("marker-flexmarker-blue", 1100, 171, "Flexoffice FlexMARKER permanent marker — blue"),
  markerRed: c("marker-flexmarker-red", 1100, 151, "Flexoffice FlexMARKER permanent marker — red"),
  markerWhiteboard: c("marker-flexoffice-whiteboard", 1100, 146, "Flexoffice FlexMARKER whiteboard marker"),
  textmarkerPelikan: c("highlighter-pelikan-turquoise", 1100, 264, "Pelikan Textmarker 490 highlighter"),
  highlighterBlue: c("highlighter-flexoffice-blue", 1100, 134, "Flexoffice highlighter — blue"),
  highlightersYellow: c("highlighters-flexoffice-yellow", 1011, 1100, "Flexoffice highlighters — yellow"),
  highlightersBlueSet: c("highlighters-flexoffice-blue-set", 757, 1100, "Flexoffice highlighter set — blue"),
  flexlinerGreen: c("flexliner-green", 1100, 143, "Flexoffice FlexLINER pastel highlighter — green"),
  flexlinerTeal: c("flexliner-teal", 1100, 114, "Flexoffice FlexLINER pastel highlighter — teal"),
  flexlinerYellow: c("flexliner-yellow", 1100, 110, "Flexoffice FlexLINER pastel highlighter — yellow"),
  flexlinerPink: c("flexliner-pink", 1100, 142, "Flexoffice FlexLINER pastel highlighter — pink"),
  flexlinerLavender: c("flexliner-lavender", 1100, 136, "Flexoffice FlexLINER pastel highlighter — lavender"),
} satisfies Record<string, Cutout>;
