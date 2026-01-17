import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { PlansService } from './plans.service';

@Controller('plans')
export class PlansController {
    constructor(private readonly plansService: PlansService) { }

    @Post()
    createPlan(
        @Body()
        body: {
            customerId: string;
            totalAmount: number; // dollars, e.g. 1001.00
            frequency: 'monthly' | 'quarterly' | 'semi-annual' | 'annual';
            startDate: string;
            dayOfMonth: number;
        },
    ) {
        return this.plansService.createPlan(body);
    }

    @Get()
    findAll() {
        return this.plansService.findAll();
    }

    @Patch(':id/pause')
    pause(@Param('id') id: string) {
        return this.plansService.pause(id);
    }

    @Patch(':id/resume')
    resume(@Param('id') id: string) {
        return this.plansService.resume(id);
    }
}
