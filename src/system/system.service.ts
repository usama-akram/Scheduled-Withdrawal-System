import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { SystemDate } from './system-date.schema';

@Injectable()
export class SystemService {
    constructor(
        @InjectModel(SystemDate.name)
        private readonly systemModel: Model<SystemDate>,
    ) { }

    async getDate() {
        let doc = await this.systemModel.findOne();
        if (!doc) {
            doc = await this.systemModel.create({ currentDate: new Date() });
        }
        return doc.currentDate;
    }

    async jump({ days, date }: { days?: number; date?: string }) {
        let doc = await this.systemModel.findOne();
        if (!doc) doc = await this.systemModel.create({ currentDate: new Date() });

        if (date) {
            doc.currentDate = new Date(date);
        } else if (days) {
            doc.currentDate = new Date(doc.currentDate.getTime() + days * 86400000);
        }

        await doc.save();
        return doc.currentDate;
    }
}
