import { Controller, Get, Param, ParseIntPipe, Post, Patch, Delete, Body, ParseUUIDPipe, UsePipes, ValidationPipe } from '@nestjs/common';
import { IncomesService } from './incomes.service';
import { CreateIncomeDto } from './dto/create-income.dto';
import { UpdateIncomeDto } from './dto/update-income.dto';

@Controller('incomes')
export class IncomesController {
    constructor (
        private readonly incomesService: IncomesService
    ) {}

    @Get()
    getAllIncomes() {
        return this.incomesService.findAll()
    }

    @Get(':id')
    getIncomeById(@Param ('id', ParseUUIDPipe)  id: string) {
        const income = this.incomesService.findOneById((id))

        return income
    }

    @Post()
    createIncome(@Body() body: CreateIncomeDto) {
        return this.incomesService.createIncome(body)
    }

    @Patch(':id')
    updateIncome(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() body: UpdateIncomeDto,
    ) {
        return this.incomesService.updateIncome(id, body)
    }

    @Delete(':id')
    deleteIncome(@Param('id', ParseUUIDPipe) id: string) {
        return this.incomesService.deleteIncome(id)
    }
}
