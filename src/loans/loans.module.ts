import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Loan } from './loan.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Loan])],
})
export class LoansModule {}



