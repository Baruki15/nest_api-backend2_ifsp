import { 
    Body,
    Controller,
    Delete,
    Get,
    Param,
    Post,
    Put,
    Query 
} from '@nestjs/common';

import { TasksService } from './tasks.service';
import { UpdateTaskDto } from '../dto/update.task.dto';
import { CreateTaskDto } from '../dto/create.task.dto';

@Controller('tasks')
export class TasksController {
    constructor(private readonly TasksService: TasksService) {}
    findTaskById(@Param('id') id: string) {
        return this.TasksService.FindOneTask(id);
    }

    @Post()
    createTask(@Body() createTaskDto: CreateTaskDto) {
        return this.TasksService.create(createTaskDto)
    }

    @Put(':id')
    updateTask(@Param('id') id:string, @Body() updateTaskDto: UpdateTaskDto) {
        return this.TasksService.update(id, updateTaskDto)
    }

    @Delete('id')
    deleteTask(@Param('id') id: string) {
        return this.TasksService.deleteTask(id)
    }
}