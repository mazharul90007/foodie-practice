import * as React from "react";
import Svg, { Rect, Path, SvgProps } from "react-native-svg";
const VideoIcon = (props: SvgProps) => (
  <Svg viewBox="0 0 16 16" width={16} height={16} fill="none" {...props}>
    <Rect
      id="Frame"
      width={16}
      height={16}
      x={0}
      y={0}
      fill="rgb(255,255,255)"
      fillOpacity={0}
    />
    <Path
      id="Vector"
      d="M0 4.096L0 9.95568C0.0053125 11.2807 1.0875 12.3469 2.40719 12.3416L10.9481 12.3416C11.1909 12.3416 11.3862 12.1463 11.3862 11.9088L11.3862 6.04943C11.3809 4.72443 10.2991 3.65787 8.97906 3.66318L0.438125 3.66318C0.195313 3.66318 0 3.8585 0 4.096ZM11.93 6.38194L15.4563 3.80568C15.7625 3.55256 16 3.61568 16 4.07506L16 11.9297C16 12.4526 15.7097 12.3891 15.4563 12.1991L11.93 9.62819L11.93 6.38194Z"
      fill="rgb(74,140,255)"
      fillRule="nonzero"
    />
  </Svg>
);
export default VideoIcon;
