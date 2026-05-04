import { v4 as uuid } from 'uuid'
import { Income } from '../../incomes/entities/income.entity'

export const INCOMES_SEED: Income[] = [{
    id: uuid(),
    amount: 3000000,
    name: 'Sueldo',
},{
    id: uuid(),
    amount: 280000,
    name: 'Arriendo depa',
}]