import { CombatEvent } from "./CombatEvent";
import { CombatEventType } from "../CombatEventType";
import { MonsterNameData } from "../MonsterNameData";

export interface CombatConfuseStartFailureEventTarget {
  readonly battlerID?: string;
  readonly isAlreadyConfused: boolean;
  readonly isAsleep: boolean;
  readonly isAware: boolean;
  readonly monsterName?: MonsterNameData;
  readonly username?: string;
}
export interface CombatConfuseStartFailureEvent extends CombatEvent {
  readonly target: CombatConfuseStartFailureEventTarget;
  readonly type: CombatEventType.ConfuseStartFailure;
}
