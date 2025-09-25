import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    // Atlas
    MongooseModule.forRoot(
      'mongodb+srv://hoang123:hoang123@cluster0.mongodb.net/todo-db',
      { connectionName: 'atlas' },
    ),
    // Local MongoDB
    MongooseModule.forRoot(
      'mongodb://localhost:27017/todo-db',
      { connectionName: 'local' },
    ),
  ],
})
export class AppModule {}
