// src/accounts/account.schema.ts

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types, Document } from 'mongoose';
import { Customer } from '../customers/customer.schema';

@Schema({ timestamps: true })
export class Account extends Document {
  @Prop({ type: Types.ObjectId, ref: Customer.name, unique: true, required: true })
  customerId: Types.ObjectId;

  // money stored in cents
  @Prop({ required: true, min: 0 })
  balanceCents: number;
}

export const AccountSchema = SchemaFactory.createForClass(Account);
