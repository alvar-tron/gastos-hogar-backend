import { IsString, IsNumber } from "class-validator"; 

export class CreateIncomeDto {
    @IsString()
    readonly name: string;
    @IsNumber()
    readonly amount: number
}