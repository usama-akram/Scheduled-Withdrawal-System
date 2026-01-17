import { Controller, Post } from '@nestjs/common';
import { SchedularService } from './schedular.service';

@Controller('schedular')
export class SchedularController {
    constructor(private readonly schedulerService: SchedularService) { }

    @Post('run')
    run() {
        return this.schedulerService.runDaily();
    }
}
