import { Module } from '@nestjs/common';
import { PlansModule } from 'src/plans/plans.module';
import { WithdrawalsModule } from 'src/withdrawals/withdrawals.module';
import { AccountsModule } from 'src/accounts/accounts.module';
import { SystemModule } from 'src/system/system.module';
import { SchedularController } from './schedular.controller';
import { SchedularService } from './schedular.service';

@Module({
    imports: [
        PlansModule,
        WithdrawalsModule,
        AccountsModule,
        SystemModule,
    ],
    controllers: [SchedularController],
    providers: [SchedularService],
})
export class SchedularModule { }
