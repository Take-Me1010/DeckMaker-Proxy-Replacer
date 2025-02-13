import {style} from "@vanilla-extract/css"

export const overlayStyle = style({
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  backgroundColor: "rgba(0,0,0,0.5)",

  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});

export const modalContentStyle = style({
  background: "white",
  padding: "10px",
  borderRadius: "3px",
});
