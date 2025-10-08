import * as React from "react";
import Svg, { Rect, Path, SvgProps } from "react-native-svg";
const SendLogo = (props: SvgProps) => (
  <Svg viewBox="0 0 24 24" width={24} height={24} fill="none" {...props}>
    <Rect id="curved / send-2" width={24} height={24} x={0} y={0} />
    <Path
      id="shape"
      d="M9.99994 14L4.69672 11.7272C3.9668 11.4144 3.88969 10.4414 4.58143 10.0514C5.9464 9.28173 8.14778 8.14086 10.9999 7C15.9999 5 19.9999 4 19.9999 4C19.9999 4 18.9999 8 16.9999 13C15.8591 15.8522 14.7182 18.0535 13.9486 19.4185C13.5585 20.1103 12.5856 20.0331 12.2727 19.3032L9.99994 14ZM19.9999 4L9.99994 14"
      fillRule="evenodd"
      stroke="rgb(255,255,255)"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
    />
  </Svg>
);
export default SendLogo;
