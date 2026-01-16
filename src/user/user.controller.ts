import { Body, Controller, Get, Param, Post } from '@nestjs/common';

@Controller('user')
export class UserController {
  @Get()
  getUser() {
    return { name: 'John Doe', age: 30 };
  }

  @Get(':id')
  getUserById(@Param('id') id: string) {
    return { id: id, name: 'John Doe', age: 30 };
  }

  @Post()
  createUser(@Body() body: unknown) {
    return {
      message: 'User created successfully',
      data: body,
    };
  }
}
