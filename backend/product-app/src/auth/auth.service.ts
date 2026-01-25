import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { LoginDto } from './dto/LoginDto';
import { RegisterDto } from './dto/RegisterDto';
import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { UsersService } from 'src/users/users.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly userService: UsersService,
  ) {}

  async login(loginDto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: {
        username: loginDto.username,
      },
    });

    if (!user) {
      throw new NotFoundException(
        `User with username ${loginDto.username} not found`,
      );
    }
    const isPasswordValid = await bcrypt.compare(
      loginDto.password,
      user.password,
    );

    if (!isPasswordValid) {
      throw new NotFoundException('Invalid credentials');
    }
    const accesToken = await this.jwtService.signAsync({
      id: user.id,
      updated: user.updated_at,
    });
    return accesToken;
  }

  async register(registerDto: RegisterDto) {
    const user = await this.userService.create(registerDto);
    // token generate
    const accesToken = await this.jwtService.signAsync({
      id: user.id,
      updated: user.updated_at,
    });

    return accesToken;
  }
}
