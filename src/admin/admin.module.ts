import { Module } from '@nestjs/common';
import { CustomersModule } from 'src/customers/customers.module';
import { PlansModule } from 'src/plans/plans.module';
import { SystemModule } from 'src/system/system.module';
import { WithdrawalsModule } from 'src/withdrawals/withdrawals.module';
import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';

@Module({
    imports: [
        PlansModule,
        CustomersModule,
        WithdrawalsModule,
        SystemModule,
    ],
    controllers: [AdminController],
    providers: [AdminService],
})
export class AdminModule { }
