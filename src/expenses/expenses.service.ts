import { Injectable, NotFoundException } from '@nestjs/common';
import { v4 as uuid} from 'uuid'
import { CreateExpenseDto, UpdateExpenseDto } from './dto';
import { Expense } from './entities/expense.entity'

@Injectable()
export class ExpensesService {
  private expenses: Expense[] = [
    // {
    //   id: uuid(),
    //   amount: 1200,
    //   description: 'Compra unimarc',
    //   date: "12/02/2026",
    //   createdAt: new Date().toISOString(),
    //   updatedAt: new Date().toISOString(),
    // }
]

  create(createExpenseDto: CreateExpenseDto) {
    const { amount, description, date } = createExpenseDto
    const expense: Expense = {
      id: uuid(),
      amount,
      description,
      date,
      createdAt: new Date().toString()
    }

    this.expenses.push(expense)
    return expense;
  }

  findAll() {
    return this.expenses;
  }

  findOne(id: string) {
    const expense = this.expenses.find(exp => exp.id === id)

    if (!expense) throw new NotFoundException(`Expense with id=${id} not found.`)
    return expense
  }

  update(id: string, updateExpenseDto: UpdateExpenseDto) {
    let expenseDB = this.findOne(id)
        
    this.expenses = this.expenses.map(expense => {
      if(expense.id === id) {
          expenseDB.updatedAt = new Date().toString()
          expenseDB = { ...expenseDB, ...updateExpenseDto }
          return expenseDB
      }
      
      return expense
    })
    
    return expenseDB
  }

  remove(id: string) {
    this.expenses = this.expenses.filter(exp => exp.id !== id)
  }

  fillWithSeed(expenses: Expense[]) {
    this.expenses = expenses
  }
}
