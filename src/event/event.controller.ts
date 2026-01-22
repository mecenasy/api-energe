import { Controller, Get, Query } from '@nestjs/common';
import { EventService } from './event.service';
import { EventsData, EventType } from './interface';
import { columns, filters } from './mock.data';

@Controller('events')
export class EventController {
  constructor(private readonly eventService: EventService) { }

  @Get()
  async getEvents(
    @Query('timeto') timeto: string,
    @Query('timefrom') timefrom: string,
    @Query('levelfrom') levelfrom: EventType,
    @Query('levels', {
      transform: (value: string): EventType[] => value?.split(',') as EventType[]
    }) levels: EventType[],
    @Query('message') message: string,
  ): Promise<EventsData> {
    const data = await this.eventService.getEvents({ timeto, timefrom, levelfrom, levels, message });

    return {
      events: data,
      columns,
      filters
    }
  }
}
