import { Injectable } from "@nestjs/common";
import { AccountsService } from "src/accounts/accounts.service";
import { PlansService } from "src/plans/plans.service";
import { WithdrawalPlan } from "src/plans/withdrawal-plan.schema";
import { SystemService } from "src/system/system.service";
import { WithdrawalsService } from "src/withdrawals/withdrawals.service";

@Injectable()
export class SchedularService {
    constructor(
        private readonly plansService: PlansService,
        private readonly systemService: SystemService,
        private readonly withdrawalsService: WithdrawalsService,
        private readonly accountsService: AccountsService,
    ) { }

    async runDaily() {
        const today = await this.systemService.getDate();
        const plans = await this.plansService.getActivePlans();

        for (const plan of plans) {
            if (!this.isRunDate(plan, today)) continue;

            const alreadyExists = await this.withdrawalsService.exists(plan._id, today);
            if (alreadyExists) continue;

            // ✅ Source of truth
            const withdrawalsCount =
                await this.withdrawalsService.countByPlan(plan._id);

            if (withdrawalsCount >= plan.totalRuns) {
                await this.plansService.markCompleted(plan._id);
                continue;
            }

            // ✅ Correct amount calculation
            const isLastRun = withdrawalsCount === plan.totalRuns - 1;
            const amount = isLastRun
                ? plan.baseAmountCents + plan.remainder
                : plan.baseAmountCents;

            // ✅ Atomic balance protection
            const deducted = await this.accountsService.tryDeduct(
                plan.customerId,
                amount,
            );
            if (!deducted) continue;

            try {
                // ✅ Create immutable record first
                await this.withdrawalsService.create(plan._id, today, amount);

                // ✅ Then update plan
                await this.plansService.incrementRuns(plan._id);

            } catch (err) {
                // rollback balance if withdrawal insert failed
                await this.accountsService.credit(plan.customerId, amount);
            }
        }
    }

    isRunDate(plan: WithdrawalPlan, today: Date) {
        if (today < plan.startDate) return false;
        if (today.getDate() !== plan.dayOfMonth) return false;

        const diffMonths =
            (today.getFullYear() - plan.startDate.getFullYear()) * 12 +
            (today.getMonth() - plan.startDate.getMonth());

        const step =
            plan.frequency === 'monthly' ? 1 :
                plan.frequency === 'quarterly' ? 3 :
                    plan.frequency === 'semi-annual' ? 6 : 12;

        return diffMonths >= 0 && diffMonths % step === 0;
    }
}
