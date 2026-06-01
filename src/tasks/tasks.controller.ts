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

@Controller('tasks')
export class TasksController {
    constructor(private readonly TasksService: TasksService) {}
    findTaskById(@Param('id') id: string) {
        return this.TasksService.FindOneTask(id);
    }

    @Post()
    createTask(@Body() body:any) {
        return this.TasksService.create(body)
    }

    @Put(':id')
    updateTask(@Param('id') id:string, @Body() body: any) {
        return this.TasksService.update(id, body)
    }

    @Delete('id')
    deleteTask(@Param('id') id: string) {
        return this.TasksService.deleteTask(id)
    }
}