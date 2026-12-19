import { CombatEvent } from "./CombatEvent";
import { CombatEventType } from "../CombatEventType";
import { MonsterNameData } from "../MonsterNameData";

export interface CombatSleepStartEventTarget {
  readonly battlerID?: string;
  readonly monsterName?: MonsterNameData;
  readonly order: number;
  readonly username?: string;
}
export interface CombatSleepStartEvent extends CombatEvent {
  readonly abilityID: string;
  readonly target: CombatSleepStartEventTarget;
  readonly type: CombatEventType.SleepStart;
}
