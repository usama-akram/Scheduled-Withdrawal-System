// src/withdrawals/withdrawal.schema.ts

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types, Document } from 'mongoose';
import { WithdrawalPlan } from '../plans/withdrawal-plan.schema';

@Schema({ timestamps: true })
export class Withdrawal extends Document {
  @Prop({ type: Types.ObjectId, ref: WithdrawalPlan.name, required: true })
  planId: Types.ObjectId;

  @Prop({ required: true })
  scheduledDate: Date;

  @Prop({ required: true })
  amountCents: number;
}

export const WithdrawalSchema = SchemaFactory.createForClass(Withdrawal);

WithdrawalSchema.index(
  { planId: 1, scheduledDate: 1 },
  { unique: true }
);