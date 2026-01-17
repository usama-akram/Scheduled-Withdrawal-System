import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { WithdrawalPlan, WithdrawalPlanSchema } from './withdrawal-plan.schema';
import { AccountsModule } from 'src/accounts/accounts.module';
import { SystemModule } from 'src/system/system.module';
import { WithdrawalsModule } from 'src/withdrawals/withdrawals.module';
import { PlansController } from './plans.controller';
import { PlansService } from './plans.service';

@Module({
    imports: [
        MongooseModule.forFeature([
            { name: WithdrawalPlan.name, schema: WithdrawalPlanSchema },
        ]),
        AccountsModule,
        WithdrawalsModule,
        SystemModule,
    ],
    controllers: [PlansController],
    providers: [PlansService],
    exports: [PlansService], // Scheduler needs this
})
export class PlansModule { }
