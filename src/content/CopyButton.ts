export const CopyButton = () => {
  const btn = document.createElement("button");
  btn.textContent = "Copy URL";
  btn.style.backgroundColor = "darkslateblue";
  btn.style.color = "aliceblue";
  btn.style.borderRadius = "4px";
  btn.style.padding = "2px";
  btn.style.fontSize = "0.75rem";

  return btn;
};
