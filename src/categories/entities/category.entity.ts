import { Document } from "mongoose";
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'

@Schema()
export class Category extends Document {
    @Prop({
        unique: true,
        index:true,
    })
    name: string;
    imageUrl: string;
}

export const CategorySchema = SchemaFactory.createForClass(Category)