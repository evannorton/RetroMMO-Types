import { CombatEvent } from "./CombatEvent";
import { CombatEventType } from "../CombatEventType";
import { MonsterNameData } from "../MonsterNameData";

export interface CombatConfuseTickEventTarget {
  readonly battlerID?: string;
  readonly monsterName?: MonsterNameData;
  readonly username?: string;
}
export interface CombatConfuseTickEvent extends CombatEvent {
  readonly target: CombatConfuseTickEventTarget;
  readonly type: CombatEventType.ConfuseTick;
}
