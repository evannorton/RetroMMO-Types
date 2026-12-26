import { BattleResourcesUpdate } from "./BattleResourcesUpdate";
import { BattleSelectionUpdate } from "./BattleSelectionUpdate";
import { ItemInstanceUpdate } from "../ItemInstanceUpdate";

export interface BattleEndRoundBattlerAwareUpdate {
  readonly order: number;
}
export interface BattleEndRoundBattlerBleedUpdate {
  readonly order: number;
}
export interface BattleEndRoundBattlerConfuseUpdate {
  readonly order: number;
}
export interface BattleEndRoundBattlerHardenUpdate {
  readonly order: number;
}
export interface BattleEndRoundBattlerSleepUpdate {
  readonly order: number;
}
export interface BattleEndRoundBattlerPoisonUpdate {
  readonly order: number;
}
export interface BattleEndRoundBattlerSoftenUpdate {
  readonly order: number;
}
export interface BattleEndRoundBattlerUpdate {
  readonly aware?: BattleEndRoundBattlerAwareUpdate;
  readonly bleed?: BattleEndRoundBattlerBleedUpdate;
  readonly confuse?: BattleEndRoundBattlerConfuseUpdate;
  readonly harden?: BattleEndRoundBattlerHardenUpdate;
  readonly id: string;
  readonly isAlive?: boolean;
  readonly poison?: BattleEndRoundBattlerPoisonUpdate;
  readonly resources?: BattleResourcesUpdate;
  readonly sleep?: BattleEndRoundBattlerSleepUpdate;
  readonly soften?: BattleEndRoundBattlerSoftenUpdate;
}
export interface BattleEndRoundUpdate {
  readonly battlers: readonly BattleEndRoundBattlerUpdate[];
  readonly itemInstances: readonly ItemInstanceUpdate[];
  readonly selection: BattleSelectionUpdate;
}
