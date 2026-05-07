import { MongoServerError } from 'mongodb'
import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Category } from './entities/category.entity';
import { isValidObjectId, Model } from 'mongoose';
import { PaginationDto } from '../common/dto/pagination.dto'

@Injectable()
export class CategoriesService {
  @InjectModel(Category.name)
  private readonly categoryModel: Model<Category>

  async create(createCategoryDto: CreateCategoryDto) {
    createCategoryDto.name = createCategoryDto.name.toLowerCase()

    try {
      const category = await this.categoryModel.create(createCategoryDto)
  
      return category;
    } catch(error) {
      this.handleDBErrors(error, 'create')
    }
    
  }

  findAll( paginationParams: PaginationDto ) {
    const { limit = 10, offset = 0 } = paginationParams

    return this.categoryModel.find().limit(limit).skip(offset).select('-__v')
  }

  async findOne(term: string) {
    let category: Category | null = null
    
    if (isValidObjectId(term))
      category = await this.categoryModel.findById(term)
    if (!category)
      category = await this.categoryModel.findOne({ name: term.toLowerCase().trim() })
    if (!category)
      throw new NotFoundException(`Category with id or name=${term} is not found.`)
    
    return category
  }

  async update(term: string, updateCategoryDto: UpdateCategoryDto) {
    const category = await this.findOne(term)
    
    if (updateCategoryDto.name)
      updateCategoryDto.name = updateCategoryDto.name.toLowerCase()
    
    try {
      await category.updateOne(updateCategoryDto)

      return { ...category, ...updateCategoryDto }
    } catch(error) {
      this.handleDBErrors(error, 'update')
    }
  }

  async remove(id: string) {
    const {deletedCount} = await this.categoryModel.deleteOne({ _id: id })

    if (deletedCount === 0)
      throw new NotFoundException(`Category with id=${id} not found.`)

    return { message: `Category ${id} deleted successfully` }
  }

  private handleDBErrors(error: unknown, action: string) {
    if (error instanceof MongoServerError) {
      if (error.code === 11000)
        throw new BadRequestException(`Category already exists in bd ${JSON.stringify(error.keyValue)}`)

      throw new InternalServerErrorException(`Can not ${action} category.`)
    }
  }
}
