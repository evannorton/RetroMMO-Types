import { CombatEvent } from "./CombatEvent";
import { CombatEventType } from "../CombatEventType";

export interface CombatTeleportFailureEvent extends CombatEvent {
  readonly type: CombatEventType.TeleportFailure;
}
