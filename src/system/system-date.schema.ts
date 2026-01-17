// src/system/system-date.schema.ts

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class SystemDate extends Document {
  @Prop({ required: true })
  currentDate: Date;
}

export const SystemDateSchema = SchemaFactory.createForClass(SystemDate);

