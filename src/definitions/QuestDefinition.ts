export interface QuestDefinition {
  readonly availableText: string;
  readonly countsTowardTotal?: boolean;
  readonly experience: number;
  readonly giverNPCID: string;
  readonly gold: number;
  readonly inProgressText: string;
  readonly monster?: {
    readonly kills: number;
    readonly monsterID: string;
  };
  readonly name: string;
  readonly order: number;
  readonly prerequisiteQuestID?: string;
  readonly receiverNPCID: string;
}
