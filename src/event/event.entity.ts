import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import { EventType } from "./interface";

@Entity()
export class Event {
  @PrimaryGeneratedColumn('uuid')
  public id: string;

  @Column({ type: 'simple-enum', enum: EventType })
  public level: EventType;

  @Column()
  public message: string;

  @Column()
  public timestamp: Date;
}
