//accounts.controller.ts
import { Body, Controller, Post, Get } from '@nestjs/common';
import { AccountsService } from './accounts.service';
import { CreateAccountsDto } from './dto/create-accounts.dto';
import { Account } from './entity/account.entity';

@Controller('accounts')
export class AccountsController {
  constructor(private readonly accountsService: AccountsService) {}

  // @Post('register')
  // async register(@Body() dto: CreateAccountsDto): Promise<Account> {
  //   return this.accountsService.createAccount(dto);
  // }

  @Post()
  create(@Body() createAccountDto: CreateAccountsDto) {
    return this.accountsService.create(createAccountDto);
  }

  @Get()
  async findAll(): Promise<Account[]> {
    return this.accountsService.findAllAccounts();
  }
}
