import { Controller, Get, Param } from '@nestjs/common';
import { PlansService } from 'src/plans/plans.service';
import { WithdrawalsService } from 'src/withdrawals/withdrawals.service';
import { CustomersService } from 'src/customers/customers.service';

@Controller('admin')
export class AdminController {
    constructor(
        private readonly plansService: PlansService,
        private readonly withdrawalsService: WithdrawalsService,
        private readonly customersService: CustomersService,
    ) { }

    @Get('dashboard')
    async dashboard() {
        const customers = await this.customersService.findAll();
        const plans = await this.plansService.findAll();
        return { customers, plans };
    }

    @Get('plans/:id/withdrawals')
    getPlanWithdrawals(@Param('id') id: string) {
        return this.withdrawalsService.findByPlan(id);
    }
}
