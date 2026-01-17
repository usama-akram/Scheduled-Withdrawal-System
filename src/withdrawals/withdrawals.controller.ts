import { Controller, Get, Param } from '@nestjs/common';
import { WithdrawalsService } from './withdrawals.service';

@Controller('withdrawals')
export class WithdrawalsController {
    constructor(private readonly withdrawalsService: WithdrawalsService) { }

    @Get('plan/:planId')
    getForPlan(@Param('planId') planId: string) {
        return this.withdrawalsService.findByPlan(planId);
    }
}
