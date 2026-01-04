import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/CreateUser.dto';
interface user{
    name:string;
    email:string;
    password:string;
    age:number;
}

@Injectable()
export class UserService {

    private users:user[]=[]

    //Post

    async createUser(dto:CreateUserDto){
     await new Promise((resolve)=>setTimeout(resolve,5000))

        const exists= this.users.find((u)=>u.email === dto.email )

        if(exists){
            throw new ConflictException("User alrady exist");

        }

        const user:user={
            name:dto.name,
            password:dto.password,
            email:dto.email,
            age:dto.age ,

        }

        this.users.push(user);

        const{password,...rest}=user;
        return rest;

    }

    // POST

    async login(email:string,password:string){
        const user =this.users.find((u)=>u.email===email && u.password === password);

        if(!user){
            throw new NotFoundException("Not not found");
        }
    return {
        messge:'Sucessful login',
        accesstoken:'my-secret'
    }
    }

    //Get 
    async getAll(){
        return this.users;
    }

    //Get
    async getByEmail(email:string){
        const user = this.users.find((u)=>u.email===email);

        if(!user){
            throw new NotFoundException("User not found");
        }

        const{password,...rest}=user
        return rest;


    }

    //put
    async updateuser(email:string ,dto:CreateUserDto){
        const index =this.users.findIndex((u)=>u.email=== email)

        if(index==-1){
            throw new NotFoundException("User not found")
        }
        this.users[index]={email,...dto};

        const{password,...rest} =this.users[index];

        return rest;

    }

    //patch
    async patchUser(email:string,dto:Partial<{CreatedUserDto}>){
        const user = this.getByEmail(email);

        Object.assign(user,dto)
        return user;
        
    }

    async deleteUser(email:string){
        const index = this.users.findIndex((u)=>u.email===email)

        if(index == -1){
            throw new NotFoundException("user not found");
        }

        const deleteuser = this.users.splice(index,1);

        return {message:'User deleted' ,user:deleteuser[0]}
    }


    }





