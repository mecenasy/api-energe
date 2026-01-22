import { Injectable } from '@nestjs/common';
import { EventQueryParams, EventType } from './interface';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, In, Like, Repository } from 'typeorm';
import { Event } from './event.entity';
import { EventDto } from './event.dto';
import { eventLevel } from './constance';

@Injectable()
export class EventService {
  constructor(@InjectRepository(Event) private readonly eventRepository: Repository<Event>) { }

  async getEvents(params: EventQueryParams): Promise<EventDto[]> {
    const { to, from } = this.getDateRange(params.timefrom, params.timeto);

    const events = await this.eventRepository.find({
      select: ['id', 'level', 'message', 'timestamp'],
      where: {
        timestamp: Between(from, to),
        level: In(this.getLevels(params.levelfrom, params.levels)),
        message: Like(`%${params.message || ''}%`),
      }
    });

    return events;
  }

  getLevelsFrom(minLevel: EventType): EventType[] {
    const minThreshold = eventLevel[minLevel];
    const levels = Object.keys(EventType) as EventType[];

    return levels.filter((key) => eventLevel[key] >= minThreshold);
  }

  getLevels(levelFrom?: EventType, levels?: EventType[]): EventType[] {
    if (levelFrom) {
      return this.getLevelsFrom(levelFrom);
    }

    return levels && levels.length > 0 ? levels : Object.keys(EventType) as EventType[];
  }

  getDateRange(timeFrom?: string, timeTo?: string): { from: Date; to: Date } {
    return {
      from: timeFrom ? new Date(timeFrom) : new Date(0),
      to: timeTo ? new Date(timeTo) : new Date(),
    };
  }
}
