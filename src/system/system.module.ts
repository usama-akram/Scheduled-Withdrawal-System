import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { SystemDate, SystemDateSchema } from './system-date.schema';
import { SystemController } from './system.controller';
import { SystemService } from './system.service';

@Module({
    imports: [
        MongooseModule.forFeature([
            { name: SystemDate.name, schema: SystemDateSchema },
        ]),
    ],
    controllers: [SystemController],
    providers: [SystemService],
    exports: [SystemService], // PlansModule needs this
})
export class SystemModule { }
