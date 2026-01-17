import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { AccountsService } from './accounts.service';

@Controller('accounts')
export class AccountsController {
    constructor(private readonly accountsService: AccountsService) { }

    @Post('create')
    createAccount(
        @Body()
        body: {
            customerId: string;
            balanceCents?: number;
        },
    ) {
        return this.accountsService.createForCustomer(
            body.customerId,
            body.balanceCents,
        );
    }

    @Get(':customerId')
    getBalance(@Param('customerId') customerId: string) {
        return this.accountsService.getByCustomer(customerId);
    }
}
