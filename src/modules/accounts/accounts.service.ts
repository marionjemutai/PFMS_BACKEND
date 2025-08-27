//accounts.services.ts
import {
  Injectable,
  ConflictException,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Account } from './entity/account.entity';
import { CreateAccountsDto } from './dto/create-accounts.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AccountsService {
  constructor(
    @InjectRepository(Account)
    private readonly accountRepository: Repository<Account>,
  ) {}

  async create(
    createAccountDto: CreateAccountsDto,
  ): Promise<{ message: string }> {
    const user = await this.accountRepository.findOne({
      where: {
        email: createAccountDto.email,
      },
    });
    if (user) {
      throw new ConflictException('Email already exists');
    }
    const hashedPassword = await bcrypt.hash(createAccountDto.password, 12);
    const newUser = this.accountRepository.create({
      ...createAccountDto,
      password: hashedPassword,
    });
    await this.accountRepository.save(newUser);
    return {
      message: 'Account created successfully',
    };
  }

  // async createAccount(dto: CreateAccountsDto): Promise<Account> {
  //   // 1. Check if the email already exists
  //   const existingUser = await this.accountRepo.findOne({
  //     where: { email: dto.email },
  //   });

  //   if (existingUser) {
  //     throw new ConflictException('Email already exists');
  //   }

  //   try {
  //     // 2. Hash the password before saving
  //     const hashedPassword = await bcrypt.hash(dto.password, 10);

  //     // 3. Create a new account entity
  //     const account = this.accountRepo.create({
  //       ...dto,
  //       password: hashedPassword,
  //     });

  //     console.log('➡️ Attempting to save account to DB:', account);

  //     // 4. Save to DB
  //     const savedAccount = await this.accountRepo.save(account);

  //     console.log('✅ Account saved successfully:', savedAccount);

  //     return savedAccount;
  //   } catch (error) {
  //     console.error('❌ Database save error:', error);
  //     throw new InternalServerErrorException(
  //       `Failed to create account: ${error.message}`,
  //     );
  //   }
  // }

  async findAllAccounts(): Promise<Account[]> {
    return this.accountRepository.find();
  }

  async findAccountByEmail(email: string): Promise<Account | null> {
    return this.accountRepository.findOne({ where: { email } });
  }
}
