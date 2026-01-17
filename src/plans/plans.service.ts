import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { SystemService } from 'src/system/system.service';
import { WithdrawalPlan, PlanStatus } from './withdrawal-plan.schema';

@Injectable()
export class PlansService {
    constructor(
        @InjectModel(WithdrawalPlan.name)
        private readonly planModel: Model<WithdrawalPlan>,
        private readonly systemService: SystemService,
    ) { }

    async createPlan(dto) {
        const totalCents = Math.round(dto.totalAmount * 100);

        const start = new Date(dto.startDate);
        const end = new Date(start.getFullYear(), 11, 31);

        const months =
            dto.frequency === 'monthly' ? 1 :
                dto.frequency === 'quarterly' ? 3 :
                    dto.frequency === 'semi-annual' ? 6 : 12;

        let count = 0;
        let cursor = new Date(start);

        while (cursor <= end) {
            const run = new Date(cursor.getFullYear(), cursor.getMonth(), dto.dayOfMonth);
            if (run >= start && run <= end) count++;
            cursor.setMonth(cursor.getMonth() + months);
        }

        const base = Math.floor(totalCents / count);
        const remainder = totalCents - base * count;

        return this.planModel.create({
            customerId: dto.customerId,
            totalAmountCents: totalCents,
            frequency: dto.frequency,
            startDate: start,
            dayOfMonth: dto.dayOfMonth,
            totalRuns: count,
            baseAmountCents: base,
            remainder,
            status: PlanStatus.ACTIVE,
        });
    }

    async findAll() {
        return this.planModel.find().lean();
    }

    async pause(id: string) {
        return this.planModel.findByIdAndUpdate(id, { status: PlanStatus.PAUSED });
    }

    async resume(id: string) {
        return this.planModel.findByIdAndUpdate(id, { status: PlanStatus.ACTIVE });
    }

    async getActivePlans() {
        return this.planModel.find({ status: PlanStatus.ACTIVE });
    }

    // ✅ ADD THIS
    async incrementRuns(planId: Types.ObjectId) {
        return this.planModel.findByIdAndUpdate(
            planId,
            { $inc: { executedRuns: 1 } },
            { new: true },
        );
    }

    // ✅ ADD THIS
    async markCompleted(planId: Types.ObjectId) {
        return this.planModel.findByIdAndUpdate(
            planId,
            { status: PlanStatus.COMPLETED },
        );
    }
}
