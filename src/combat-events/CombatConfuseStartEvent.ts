import { CombatEvent } from "./CombatEvent";
import { CombatEventType } from "../CombatEventType";
import { MonsterNameData } from "../MonsterNameData";

export interface CombatConfuseStartEventTarget {
  readonly battlerID?: string;
  readonly monsterName?: MonsterNameData;
  readonly order: number;
  readonly username?: string;
}
export interface CombatConfuseStartEvent extends CombatEvent {
  readonly abilityID: string;
  readonly target: CombatConfuseStartEventTarget;
  readonly type: CombatEventType.ConfuseStart;
}
