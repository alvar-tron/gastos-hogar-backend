import { IsDate, IsNumber, IsString } from "class-validator";

export class CreateExpenseDto {
    @IsNumber()
    amount: Number;
    
    @IsString()
    description: string;
    
    @IsString()
    date: string;
}
