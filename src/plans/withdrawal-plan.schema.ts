// src/plans/withdrawal-plan.schema.ts

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types, Document } from 'mongoose';
import { Customer } from '../customers/customer.schema';

export enum PlanFrequency {
  MONTHLY = 'monthly',
  QUARTERLY = 'quarterly',
  SEMI_ANNUAL = 'semi-annual',
  ANNUAL = 'annual',
}

export enum PlanStatus {
  ACTIVE = 'active',
  PAUSED = 'paused',
  COMPLETED = 'completed',
}

@Schema({ timestamps: true })
export class WithdrawalPlan extends Document {
  @Prop({ type: Types.ObjectId, ref: Customer.name, required: true })
  customerId: Types.ObjectId;

  @Prop({ required: true })
  totalAmountCents: number;

  @Prop({ enum: PlanFrequency, required: true })
  frequency: PlanFrequency;

  @Prop({ required: true })
  startDate: Date;

  @Prop({ required: true, min: 1, max: 28 })
  dayOfMonth: number;

  @Prop({ enum: PlanStatus, default: PlanStatus.ACTIVE })
  status: PlanStatus;

  // how many times this plan will run until Dec 31
  @Prop({ required: true })
  totalRuns: number;

  // floor(total / totalRuns)
  @Prop({ required: true })
  baseAmountCents: number;

  // remainder = total - base * totalRuns
  @Prop({ required: true })
  remainder: number;

  // how many withdrawals already executed
  @Prop({ default: 0 })
  executedRuns: number;
}

export const WithdrawalPlanSchema = SchemaFactory.createForClass(WithdrawalPlan);
