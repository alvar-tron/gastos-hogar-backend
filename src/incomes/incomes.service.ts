import { Injectable, NotFoundException } from '@nestjs/common';
import { Income } from './interfaces/income.interface'
import { CreateIncomeDto, UpdateIncomeDto } from './dto'
import { v4 as uuid } from 'uuid'


@Injectable()
export class IncomesService {
    private incomes:Income[] = [
    // {
    //     id: uuid(),
    //     name: 'Sueldo',
    //     amount: 1200,
    // }, {
    //     id: uuid(),
    //     name: 'Devolución impuesto',
    //     amount: 1200,
    // }
]

    findAll() {
        return this.incomes
    }

    findOneById(id: string) {
        const income = this.incomes.find(income => income.id === id)

        if (!income) throw new NotFoundException(`Income with id=${id} not found.`)

        return income
    }

    createIncome(createIncomeDto: CreateIncomeDto) {
        const newIncome: Income = {
            id: uuid(),
            ...createIncomeDto,
        }

        this.incomes.push(newIncome)

        return newIncome
    }

    updateIncome(id: string, updateIncomeDto: UpdateIncomeDto) {
        let incomeDB = this.findOneById(id)
        
        this.incomes = this.incomes.map(income => {
            if(income.id === id) {
                incomeDB = { ...incomeDB, ...updateIncomeDto, id }
                return incomeDB
            }
            
            return income
        })
        
        return incomeDB
    }

    deleteIncome(id: string) {
        this.findOneById(id)

        this.incomes = this.incomes.filter(income => income.id !== id)

        return this.incomes
    }


    fillWithSeed(incomes: Income[]) {
        this.incomes = incomes
    }

}
