import { style } from "@vanilla-extract/css";

export const iconButtonStyle = style({
  borderWidth: "2px",
  borderColor: "black",
  borderStyle: "solid",
  borderRadius: "0.5rem",
  backgroundColor: "transparent",
  cursor: "pointer",
  ":hover": {
    backgroundColor: "#BAD3FF",
  },
});
