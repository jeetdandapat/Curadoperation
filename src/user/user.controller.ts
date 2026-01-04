import { Body, Controller, Delete, Get, Param, Patch, Post, Put } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/CreateUser.dto';
import { LoginUserDto } from './dto/LoginUser.dto';

@Controller('user')
export class UserController {
    constructor(private readonly data:UserService){}

    @Post('register')
    createUser(@Body() CreateUserDto:CreateUserDto){
        return this.data.createUser(CreateUserDto)

    }

    @Post('login')
    loginuser(@Body()login:LoginUserDto){
        return this.data.login(login.email,login.password);
    }

    @Get(':email')
    getByemail(@Param('email') email:string){
        return this.data.getByEmail(email)
    }

    @Put(':email')
    update(@Param('email') email:string,@Body() CreateUserDto:CreateUserDto){
        return this.data.updateuser(email,CreateUserDto)

    }
    @Patch(':email')
    patchUser(@Param('email') email:string,@Body() data:Partial<CreateUserDto>){
        return this.data.patchUser(email,data);
    }
    @Delete(":email")
        deleteuser(@Param('email') email:string){
 return this.data.deleteUser(email);
        }
    
}
