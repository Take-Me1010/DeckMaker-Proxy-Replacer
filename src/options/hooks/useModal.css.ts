import { style, StyleRule } from "@vanilla-extract/css";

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

const commonButtonStyle: StyleRule = {
  padding: "0.1rem 0.5rem",
  borderRadius: "5px",
};

export const primaryButtonStyle = style({
  color: "white",
  border: "1px solid blue",
  backgroundColor: "blue",
  ...commonButtonStyle,
});

export const dangerButtonStyle = style({
  color: "white",
  border: "1px solid red",
  backgroundColor: "red",
  ...commonButtonStyle,
});

export const cancelButtonStyle = style({
  color: "black",
  border: "1px solid black",
  backgroundColor: "white",
  ...commonButtonStyle,
});
