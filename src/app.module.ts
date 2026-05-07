import { join } from 'path'
import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static'
import { IncomesModule } from './incomes/incomes.module';
import { ExpensesModule } from './expenses/expenses.module';
import { SeedModule } from './seed/seed.module';
import { CategoriesModule } from './categories/categories.module';
import { MongooseModule } from '@nestjs/mongoose';
import { CommonModule } from './common/common.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AppConfig } from './config/app.config';
import { JoiValidationSchema } from './config/joi.validation';

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [AppConfig],
      validationSchema: JoiValidationSchema,
    }),
    IncomesModule,
    ExpensesModule,
    CategoriesModule,
    SeedModule,
    ServeStaticModule.forRoot({
      rootPath: join(__dirname,'..','public'),
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get<string>('MONGODB'),
        dbName: 'gastoshogar',
      }),
      inject: [ConfigService],
    }),
    CommonModule,
  ],
  controllers: [],
  providers: [],
})

export class AppModule {
  constructor() {
    console.log(process.env)
   }
}
