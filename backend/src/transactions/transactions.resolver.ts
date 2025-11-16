import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { TransactionsService } from './transactions.service';
import { Transaction } from './entities/transaction.entity';
import { CreateTransactionInput } from './dto/create-transaction.input';
import { UpdateTransactionInput } from './dto/update-transaction.input';
import { TransactionType } from '../common/enums/transaction-type.enum';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { TransactionSummary } from './dto/transaction-summary.type';

@Resolver(() => Transaction)
@UseGuards(JwtAuthGuard)
export class TransactionsResolver {
  constructor(private transactionsService: TransactionsService) {}

  @Mutation(() => Transaction)
  createTransaction(
    @Args('input') createTransactionInput: CreateTransactionInput,
    @CurrentUser() user: any,
  ) {
    return this.transactionsService.create(createTransactionInput, user.id);
  }

  @Query(() => [Transaction], { name: 'transactions' })
  findAll(
    @CurrentUser() user: any,
    @Args('type', { nullable: true, type: () => TransactionType })
    type?: TransactionType,
    @Args('categoryId', { nullable: true, type: () => ID }) categoryId?: string,
    @Args('projectId', { nullable: true, type: () => ID }) projectId?: string,
    @Args('startDate', { nullable: true, type: () => Date }) startDate?: Date,
    @Args('endDate', { nullable: true, type: () => Date }) endDate?: Date,
  ) {
    return this.transactionsService.findAll(
      user.id,
      type,
      categoryId,
      projectId,
      startDate,
      endDate,
    );
  }

  @Query(() => Transaction, { name: 'transaction' })
  findOne(@Args('id', { type: () => ID }) id: string) {
    return this.transactionsService.findOne(id);
  }

  @Query(() => TransactionSummary, { name: 'transactionSummary' })
  getSummary(
    @CurrentUser() user: any,
    @Args('startDate', { nullable: true, type: () => Date }) startDate?: Date,
    @Args('endDate', { nullable: true, type: () => Date }) endDate?: Date,
  ) {
    return this.transactionsService.getSummary(user.id, startDate, endDate);
  }

  @Mutation(() => Transaction)
  updateTransaction(
    @Args('id', { type: () => ID }) id: string,
    @Args('input') updateTransactionInput: UpdateTransactionInput,
  ) {
    return this.transactionsService.update(id, updateTransactionInput);
  }

  @Mutation(() => Transaction)
  removeTransaction(@Args('id', { type: () => ID }) id: string) {
    return this.transactionsService.remove(id);
  }
}
