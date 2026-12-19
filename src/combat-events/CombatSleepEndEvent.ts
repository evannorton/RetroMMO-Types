import { CombatEvent } from "./CombatEvent";
import { CombatEventType } from "../CombatEventType";
import { MonsterNameData } from "../MonsterNameData";

export interface CombatSleepEndEventTarget {
  readonly battlerID?: string;
  readonly monsterName?: MonsterNameData;
  readonly username?: string;
}
export interface CombatSleepEndEvent extends CombatEvent {
  readonly target: CombatSleepEndEventTarget;
  readonly type: CombatEventType.SleepEnd;
}
