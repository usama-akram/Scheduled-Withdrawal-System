import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Customer } from './customer.schema';

@Injectable()
export class CustomersService {
    constructor(
        @InjectModel(Customer.name)
        private readonly customerModel: Model<Customer>,
    ) { }

    async create(name: string, email: string) {
        return this.customerModel.create({ name, email });
    }

    async findAll() {
        return this.customerModel.find().lean();
    }
}
