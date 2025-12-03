import * as React from "react";
import { Button } from "primereact/button";

export interface IAppProps {
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  icon?: string;
  label?: string;
  ariaLabel?: string;
  tooltip?: string;
  style?: React.CSSProperties;
}

export default function CommonButton(props: IAppProps) {
  return (
    <Button
      tooltip={props.tooltip}
      tooltipOptions={{
        position: "bottom",
        mouseTrack: true,
        mouseTrackTop: 15,
        className: "small-tooltip",
      }}
      icon={props.icon}
      className={props.className}
      style={props.style} 
      onClick={props.onClick}
      disabled={props.disabled}
      aria-label={props.ariaLabel}
      unstyled
      label={props.value ?? "\u200B"}
    />
  );
}
