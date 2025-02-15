import type { IconBaseProps, IconType } from "react-icons";

import { iconButtonStyle } from "./IconButton.css";

export const IconButton: React.FC<{
  icon: React.ReactElement<IconBaseProps, IconType>;
  content?: React.ReactElement;
  onClick: () => void;
}> = ({ icon: Icon, onClick, content }) => {
  return (
    <button className={iconButtonStyle} onClick={onClick}>
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
        }}
      >
        {Icon}
        {content}
      </span>
    </button>
  );
};
