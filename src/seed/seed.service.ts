import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { IncomesService } from '../incomes/incomes.service';
import { ExpensesService } from '../expenses/expenses.service';
import { ProductCategoriesResponse } from './products-response.interface';
import { INCOMES_SEED } from './data/incomes.seed'
import {  EXPENSES_SEED } from './data/expenses.seed'
import { Category } from '../categories/entities/category.entity';
import { CreateCategoryDto } from '../categories/dto/create-category.dto';
import { AxiosAdapter } from '../common/adapters/axios.adapter';

@Injectable()
export class SeedService {
  constructor (
    private readonly incomesService: IncomesService,
    private readonly expensesService: ExpensesService,
    @InjectModel(Category.name) private readonly categoryModel: Model<Category>,
    private readonly http: AxiosAdapter
  ) {}

  async populateDB() {
    await this.categoryModel.deleteMany()
    
    this.incomesService.fillWithSeed(INCOMES_SEED)
    this.expensesService.fillWithSeed(EXPENSES_SEED)

    const data = await this.http.get<ProductCategoriesResponse>('https://dummyjson.com/products/categories?limit=1')
    const categoriesToInsert: CreateCategoryDto[] = []
    
    data.forEach((category) => {
      categoriesToInsert.push({
        name: category.name.toLowerCase(),
        imageUrl: 'foto',
      })
    })

    await this.categoryModel.insertMany(categoriesToInsert)

    return "SEED excecuted"
  }
}
