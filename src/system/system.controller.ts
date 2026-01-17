import { Controller, Get, Post, Body } from '@nestjs/common';
import { SystemService } from './system.service';

@Controller('system')
export class SystemController {
    constructor(private readonly systemService: SystemService) { }

    @Get('date')
    getDate() {
        return this.systemService.getDate();
    }

    @Post('jump')
    jump(
        @Body()
        body: { days?: number; date?: string },
    ) {
        return this.systemService.jump(body);
    }
}
