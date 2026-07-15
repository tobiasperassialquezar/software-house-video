import { interpolate } from "remotion";
import { ease } from "./easings";

export const lerp = (
  frame: number,
  [f0, f1]: [number, number],
  [v0, v1]: [number, number],
  easing = ease.outCubic
) =>
  interpolate(frame, [f0, f1], [v0, v1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

export const fadeIn  = (frame: number, start: number, dur = 20) =>
  lerp(frame, [start, start + dur], [0, 1], ease.outCubic);

export const fadeOut = (frame: number, start: number, dur = 18) =>
  lerp(frame, [start, start + dur], [1, 0], ease.inCubic);

export const riseIn  = (frame: number, start: number, dur = 30, dist = 60) =>
  lerp(frame, [start, start + dur], [dist, 0], ease.outExpo);

export const slideLeft  = (frame: number, start: number, dur = 28, dist = 120) =>
  lerp(frame, [start, start + dur], [dist, 0], ease.outExpo);

export const slideRight = (frame: number, start: number, dur = 28, dist = 120) =>
  lerp(frame, [start, start + dur], [-dist, 0], ease.outExpo);
