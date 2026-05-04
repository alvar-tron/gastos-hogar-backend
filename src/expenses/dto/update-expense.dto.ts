import { PartialType } from '@nestjs/mapped-types';
import { IsNumber, IsString } from "class-validator";
import { CreateExpenseDto } from './create-expense.dto';

export class UpdateExpenseDto extends PartialType(CreateExpenseDto) {
    @IsNumber()
    amount: Number;
    
    @IsString()
    description: string;
    
    @IsString()
    date: string;
}
