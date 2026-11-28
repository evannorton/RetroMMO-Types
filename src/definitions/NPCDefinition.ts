import { Definition } from "./Definition";

export interface NPCDefinition extends Definition {
  readonly actorImagePath: string;
  readonly dialogue?: string;
  readonly encounterID?: string;
  readonly innCost?: number;
  readonly name: string;
  readonly questExchangerID?: string;
  readonly shopID?: string;
}
