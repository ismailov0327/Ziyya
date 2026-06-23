import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  getAllUsers() {
    return [
      {
        id: 1,
        firstName: 'Admin',
        lastName: 'Ziyya',
      },
    ];
  }
}