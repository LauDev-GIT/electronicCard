import { Controller, Get, Post, Delete, Param } from '@nestjs/common';

@Controller('users')
export class UsersController {
  @Get()
  getUsers(): string {
    return 'Voici tous les utilisateurs';
  }
  @Get('/second')
  getSecondUser(): string {
    return 'voici le deuxieme utilisateur';
  }
  // generer par ia copilot
  // @Get('id/:id')
  //getUserById(): string {
  // return "Voici l'utilisateur avec l'id spécifié";
  //}

  @Get('/id/:idparam')
  getUser(@Param('idparam') myid: string): string {
    if (typeof myid) return 'please provide  an  number id';
  }

  // @Get('/id/:idparam')
  // getUser(@Param('idparam') myid: string): string {
  //  if (!myid) {
  //    return 'please provide  an  number id';
  //  }
  //  return myid;
  //  }

  /*
  @Post()
  createUser(): string {
    return 'this.usersService.createUser()';
  }

  @Delete(':id')
  deleteUser(): string {
    return 'this.usersService.deleteUser()';
  }

  @Get(':id')
  getUserById(): string {
    return 'this.usersService.getUserById()';
  }
  @Get('email/:email')
  getUserByEmail(): string {
    return 'this.usersService.getUserByEmail()';
  }*/
}
