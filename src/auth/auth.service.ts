import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

import { UserService } from '../user/user.service';

@Injectable()
export class AuthService {

  constructor(
    private userService: UserService,
    private jwtService: JwtService,
  ) {}

  async login(data: any) {

    const user = await this.userService.findByEmail(data.email);

    if (!user) {
      throw new Error('User not found');
    }

    const isMatch = await bcrypt.compare(
      data.password,
      user.password,
    );

    if (!isMatch) {
      throw new Error('Invalid password');
    }

    const payload = {
      id: user.id,
      email: user.email,
    };

    return {
      access_token:
       this.jwtService.sign(payload),
    };
  }
}