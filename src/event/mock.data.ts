import { EventQueryParams, Filter } from "./interface";
import { EventDto } from "./event.dto";

export const columns: Record<keyof EventDto, string> = {
  id: 'ID',
  level: 'Level',
  message: 'Wiadomość',
  timestamp: 'Czas',
};
export const filters: Record<keyof EventQueryParams, Filter> = {
  timefrom: {
    name: 'Czas od',
    type: 'datetime-local',
  },
  timeto: {
    name: 'Czas do',
    type: 'datetime-local',
  },
  levelfrom: {
    name: 'Level od',
    type: 'options',
    values: ['DEBUG', 'INFO', 'WARNING', 'ERROR'],
    multiple: false
  },
  levels: {
    name: 'Levels',
    values: ['DEBUG', 'INFO', 'WARNING', 'ERROR'],
    type: 'options',
    multiple: true
  },
  message: {
    name: 'Wiadomość',
    type: 'text',
  }
}