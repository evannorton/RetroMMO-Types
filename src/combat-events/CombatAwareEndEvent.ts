import { CombatEvent } from "./CombatEvent";
import { CombatEventType } from "../CombatEventType";
import { MonsterNameData } from "../MonsterNameData";

export interface CombatAwareEndEventTarget {
  readonly battlerID?: string;
  readonly monsterName?: MonsterNameData;
  readonly username?: string;
}
export interface CombatAwareEndEvent extends CombatEvent {
  readonly target: CombatAwareEndEventTarget;
  readonly type: CombatEventType.AwareEnd;
}
