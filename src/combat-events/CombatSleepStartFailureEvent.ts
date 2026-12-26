import { CombatEvent } from "./CombatEvent";
import { CombatEventType } from "../CombatEventType";
import { MonsterNameData } from "../MonsterNameData";

export interface CombatSleepStartFailureEventTarget {
  readonly battlerID?: string;
  readonly isAlreadyAsleep: boolean;
  readonly isAware: boolean;
  readonly isConfused: boolean;
  readonly monsterName?: MonsterNameData;
  readonly username?: string;
}
export interface CombatSleepStartFailureEvent extends CombatEvent {
  readonly target: CombatSleepStartFailureEventTarget;
  readonly type: CombatEventType.SleepStartFailure;
}
