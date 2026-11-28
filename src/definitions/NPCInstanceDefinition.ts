import { Definition } from "./Definition";
import { Direction } from "../Direction";

export interface NPCInstanceDefinition extends Definition {
  readonly npcID: string;
  readonly startDirection: Direction;
}
