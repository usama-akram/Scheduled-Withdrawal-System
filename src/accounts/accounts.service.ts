import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types, ClientSession } from 'mongoose';
import { Account } from './account.schema';

@Injectable()
export class AccountsService {
    constructor(
        @InjectModel(Account.name)
        private readonly accountModel: Model<Account>,
    ) { }

    async createForCustomer(customerId: string, initialBalanceCents = 1_000_000) {
        return this.accountModel.create({
            customerId,
            balanceCents: initialBalanceCents,
        });
    }

    async getByCustomer(customerId: string) {
        const acc = await this.accountModel.findOne({ customerId }).lean();
        if (!acc) throw new NotFoundException('Account not found');
        return acc;
    }

    async tryDeduct(customerId: Types.ObjectId, amountCents: number, session?: ClientSession) {
        const res = await this.accountModel.findOneAndUpdate(
            { customerId, balanceCents: { $gte: amountCents } },
            { $inc: { balanceCents: -amountCents } },
            { new: true, session },
        );
        return res; // null = insufficient funds
    }

    async credit(customerId: Types.ObjectId, amountCents: number) {
        return this.accountModel.findOneAndUpdate(
            { customerId },
            { $inc: { balanceCents: amountCents } },
            { new: true },
        );
    }
}
