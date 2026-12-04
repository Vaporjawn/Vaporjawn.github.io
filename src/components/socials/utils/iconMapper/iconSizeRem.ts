// clamp() scales the icon glyphs continuously with viewport width instead
// of staying a flat 2.5rem down to the narrowest phones — at ~320-390px
// wide, 6 icons at a fixed 2.5rem plus gaps no longer fit on one row,
// forcing extra wrapped rows and adding to the page's total height.
export const iconSizeRem = "clamp(1.75rem, 5.5vw, 2.5rem)";
