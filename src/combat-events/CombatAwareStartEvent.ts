import { CombatEvent } from "./CombatEvent";
import { CombatEventType } from "../CombatEventType";
import { MonsterNameData } from "../MonsterNameData";

export interface CombatAwareStartEventTarget {
  readonly battlerID?: string;
  readonly monsterName?: MonsterNameData;
  readonly order: number;
  readonly username?: string;
}
export interface CombatAwareStartEvent extends CombatEvent {
  readonly target: CombatAwareStartEventTarget;
  readonly type: CombatEventType.AwareStart;
}
