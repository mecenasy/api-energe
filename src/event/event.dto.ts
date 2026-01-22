import { EventType } from "./interface";

export class EventDto {
  public id: string;
  public level: EventType;
  public message: string;
  public timestamp: Date;
}
