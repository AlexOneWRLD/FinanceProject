import { ObjectType, Field } from '@nestjs/graphql';

@ObjectType()
export class TransactionSummary {
  @Field()
  totalIncome: number;

  @Field()
  totalExpense: number;

  @Field()
  balance: number;
}
