import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types, ClientSession } from 'mongoose';
import { Withdrawal } from './withdrawal.schema';

@Injectable()
export class WithdrawalsService {
    constructor(
        @InjectModel(Withdrawal.name)
        private readonly withdrawalModel: Model<Withdrawal>,
    ) { }

    async create(planId: Types.ObjectId, scheduledDate: Date, amountCents: number, session?: ClientSession) {
        const [withdrawal] = await this.withdrawalModel.create([{
            planId,
            scheduledDate,
            amountCents,
        }], { session });
        return withdrawal;
    }

    async exists(planId: Types.ObjectId, scheduledDate: Date) {
        return this.withdrawalModel.exists({ planId, scheduledDate });
    }

    async countByPlan(planId: Types.ObjectId): Promise<number> {
        return this.withdrawalModel.countDocuments({ planId });
    }

    async findByPlan(planId: string) {
        return this.withdrawalModel
            .find({ planId: new Types.ObjectId(planId) })
            .lean();
    }
}
