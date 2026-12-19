import { CombatEvent } from "./CombatEvent";
import { CombatEventType } from "../CombatEventType";
import { MonsterNameData } from "../MonsterNameData";

export interface CombatSleepTickEventTarget {
  readonly battlerID?: string;
  readonly monsterName?: MonsterNameData;
  readonly username?: string;
}
export interface CombatSleepTickEvent extends CombatEvent {
  readonly target: CombatSleepTickEventTarget;
  readonly type: CombatEventType.SleepTick;
}
