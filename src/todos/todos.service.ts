import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Todo, TodoDocument } from './schemas/todo.schema';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { QueryTodoDto } from './dto/query-todo.dto';

@Injectable()
export class TodosService {
  constructor(@InjectModel(Todo.name) private todoModel: Model<TodoDocument>) {}

  async create(dto: CreateTodoDto): Promise<Todo> {
    const todo = new this.todoModel(dto);
    return todo.save();
  }

  async findAll(query: QueryTodoDto) {
    const { limit, offset, status, search } = query;

    const filter: any = {};
    if (status) filter.status = status;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
      ];
    }

    const [items, total] = await Promise.all([
      this.todoModel.find(filter).sort({ createdAt: -1 }).skip(offset).limit(limit).lean(),
      this.todoModel.countDocuments(filter),
    ]);

    return {
      statusCode: 200,
      data: {
        items,
        meta: {
          limit,
          offset,
          total,
          totalPages: limit ? Math.ceil(total / limit) : null,
        },
      },
    };
  }

  async findOne(id: string): Promise<Todo> {
    const todo = await this.todoModel.findById(id).lean();
    if (!todo) throw new NotFoundException('Todo not found');
    return todo;
  }

  async update(id: string, dto: UpdateTodoDto): Promise<Todo> {
    const todo = await this.todoModel.findByIdAndUpdate(id, dto, { new: true }).lean();
    if (!todo) throw new NotFoundException('Todo not found');
    return todo;
  }

  async remove(id: string): Promise<void> {
    const result = await this.todoModel.findByIdAndDelete(id);
    if (!result) throw new NotFoundException('Todo not found');
  }
}
