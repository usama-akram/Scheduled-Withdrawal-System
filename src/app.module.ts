import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MongooseModule } from '@nestjs/mongoose';
import { AccountsModule } from './accounts/accounts.module';
import { CustomersModule } from './customers/customers.module';
import { PlansModule } from './plans/plans.module';
import { WithdrawalsModule } from './withdrawals/withdrawals.module';
import { SchedularModule } from './schedular/schedular.module';
import { SystemModule } from './system/system.module';
import { AdminModule } from './admin/admin.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017', {
      dbName: 'mcubed',
      retryWrites: false,
    }),
    AccountsModule,
    CustomersModule,
    PlansModule,
    WithdrawalsModule,
    SchedularModule,
    SystemModule,
    AdminModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
