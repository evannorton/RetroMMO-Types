import { Color } from "../Color";
import { Definition } from "./Definition";
import { Direction } from "../Direction";

export interface ReadableDefinition extends Definition {
  readonly color: Color;
  readonly contents: string;
  readonly height: number;
  readonly horizontalAlignment: "center" | "left" | "right";
  readonly imagePath: string;
  readonly interactDirections?: readonly Direction[];
  readonly interactText: string;
}
