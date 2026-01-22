import { EventDto } from "./event.dto";

export enum EventType {
  DEBUG = 'DEBUG',
  INFO = 'INFO',
  WARNING = 'WARNING',
  ERROR = 'ERROR',
}

export interface EventQueryParams {
  timeto?: string;
  timefrom?: string;
  levelfrom?: EventType;
  levels?: EventType[];
  message?: string;
}

export type EventLevel = Record<keyof typeof EventType, number>;

export interface Filter {
  name: string;
  type: string;
  values?: string[];
  multiple?: boolean;
}

export interface EventsData {
  events: EventDto[];
  filters: Record<keyof EventQueryParams, Filter>;
  columns: Record<keyof EventDto, string>;

}