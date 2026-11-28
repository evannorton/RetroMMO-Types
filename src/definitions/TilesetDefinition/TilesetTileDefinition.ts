import { TilesetTileAnimationFrameDefinition } from "./TilesetTileAnimationFrameDefinition";

export interface TilesetTileDefinition {
  readonly animationFrames: readonly TilesetTileAnimationFrameDefinition[];
  readonly bankID?: string;
  readonly chestID?: string;
  readonly combinationLockID?: string;
  readonly enterableID?: string;
  readonly extendsNPC?: boolean;
  readonly npcInstanceID?: string;
  readonly pianoID?: string;
  readonly reachableID?: string;
  readonly readableID?: string;
}
