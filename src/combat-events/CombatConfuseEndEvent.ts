import { CombatEvent } from "./CombatEvent";
import { CombatEventType } from "../CombatEventType";
import { MonsterNameData } from "../MonsterNameData";

export interface CombatConfuseEndEventTarget {
  readonly battlerID?: string;
  readonly monsterName?: MonsterNameData;
  readonly username?: string;
}
export interface CombatConfuseEndEvent extends CombatEvent {
  readonly target: CombatConfuseEndEventTarget;
  readonly type: CombatEventType.ConfuseEnd;
}
