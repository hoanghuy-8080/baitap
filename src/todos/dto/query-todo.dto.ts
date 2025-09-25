import { IsIn, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { TodoStatus } from '../schemas/todo.schema';

export class QueryTodoDto {
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  offset = 0;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  limit = 10;

  @IsOptional()
  @IsIn(Object.values(TodoStatus))
  status?: string;

  @IsOptional()
  @IsString()
  search?: string;
}
