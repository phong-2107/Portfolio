import type { CSSProperties } from "react";

type RibbonsProps = {
  colors?: string[];
  baseSpring?: number;
  baseFriction?: number;
  baseThickness?: number;
  offsetFactor?: number;
  maxAge?: number;
  pointCount?: number;
  speedMultiplier?: number;
  enableFade?: boolean;
  enableShaderEffect?: boolean;
  effectAmplitude?: number;
  backgroundColor?: [number, number, number, number];
  style?: CSSProperties;
};

declare const Ribbons: (props: RibbonsProps) => JSX.Element;

export default Ribbons;
