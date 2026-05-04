import { v4 as uuid } from 'uuid'
import { Expense } from '../../expenses/entities/expense.entity'

export const EXPENSES_SEED: Expense[] = [{
    id: uuid(),
    amount: 2000,
    description: 'Compra golosina',
    date: "23/02/1989",
    createdAt: "23/02/1989",
},{
    id: uuid(),
    amount: 3000,
    description: 'Compra golosina 2',
    date: "23/02/1989",
    createdAt: "23/02/1989",
},{
    id: uuid(),
    amount: 4000,
    description: 'Compra golosina 3',
    date: "23/02/1989",
    createdAt: "23/02/1989",
},]