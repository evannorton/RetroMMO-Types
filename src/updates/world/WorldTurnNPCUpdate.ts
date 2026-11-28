import { Direction } from "../../Direction";

export interface WorldTurnNPCUpdate {
  direction: Direction;
  npcInstanceID: string;
  wasInteracted?: boolean;
}
