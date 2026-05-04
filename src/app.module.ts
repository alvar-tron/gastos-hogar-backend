import { join } from 'path'
import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static'
import { IncomesModule } from './incomes/incomes.module';
import { ExpensesModule } from './expenses/expenses.module';
import { SeedModule } from './seed/seed.module';
import { CategoriesModule } from './categories/categories.module';
import { MongooseModule } from '@nestjs/mongoose';
import { CommonModule } from './common/common.module';

@Module({
  imports: [
    IncomesModule,
    ExpensesModule,
    SeedModule,
    ServeStaticModule.forRoot({
      rootPath: join(__dirname,'..','public'),
    }),
    MongooseModule.forRoot('mongodb://localhost:27017/gastos-hogar'),
    CategoriesModule,
    CommonModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
