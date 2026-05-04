import { isNumber, IsString, IsNumber, isString, IsUUID, IsOptional } from "class-validator"; 

export class UpdateIncomeDto {
    @IsString()
    @IsUUID()
    @IsOptional()
    readonly id?: string;
    

    @IsString()
    @IsOptional()
    readonly name?: string
    
    @IsNumber()
    @IsOptional()
    readonly amount?: number
}