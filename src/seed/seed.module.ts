import { Module } from '@nestjs/common';
import { SeedService } from './seed.service';
import { IncomesModule } from '../incomes/incomes.module';
import { ExpensesModule } from '../expenses/expenses.module';
import { SeedController } from './seed.controller';

@Module({
  imports: [IncomesModule, ExpensesModule],
  controllers: [SeedController],
  providers: [SeedService],
})
export class SeedModule { }
