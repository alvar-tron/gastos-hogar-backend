import { Injectable } from '@nestjs/common';
import { IncomesService } from '../incomes/incomes.service';
import { ExpensesService } from '../expenses/expenses.service';

import { INCOMES_SEED } from './data/incomes.seed'
import {  EXPENSES_SEED } from './data/expenses.seed'

@Injectable()
export class SeedService {
  constructor (
    private readonly incomesService: IncomesService,
    private readonly expensesService: ExpensesService
  ) {}

  populateDB() {
    this.incomesService.fillWithSeed(INCOMES_SEED)
    this.expensesService.fillWithSeed(EXPENSES_SEED)

    return "SEED excecuted"
  }
}
