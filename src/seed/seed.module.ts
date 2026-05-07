import { Module } from '@nestjs/common';
import { SeedService } from './seed.service';
import { IncomesModule } from '../incomes/incomes.module';
import { ExpensesModule } from '../expenses/expenses.module';
import { SeedController } from './seed.controller';
import { CategoriesModule } from '../categories/categories.module';
import { CommonModule } from '../common/common.module'

@Module({
  imports: [CommonModule, IncomesModule, ExpensesModule, CategoriesModule],
  controllers: [SeedController],
  providers: [SeedService],
})
export class SeedModule { }
