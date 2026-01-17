import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Withdrawal, WithdrawalSchema } from './withdrawal.schema';
import { WithdrawalsController } from './withdrawals.controller';
import { WithdrawalsService } from './withdrawals.service';

@Module({
    imports: [
        MongooseModule.forFeature([
            { name: Withdrawal.name, schema: WithdrawalSchema },
        ]),
    ],
    controllers: [WithdrawalsController],
    providers: [WithdrawalsService],
    exports: [WithdrawalsService], // scheduler + plans need this

})
export class WithdrawalsModule { }
