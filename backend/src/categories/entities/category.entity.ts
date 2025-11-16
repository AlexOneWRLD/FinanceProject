import { ObjectType, Field, ID } from '@nestjs/graphql';
import { TransactionType } from '../../common/enums/transaction-type.enum';

@ObjectType()
export class Category {
  @Field(() => ID)
  id: string;

  @Field()
  name: string;

  @Field(() => TransactionType)
  type: TransactionType;

  @Field({ nullable: true })
  parentId?: string;

  @Field({ nullable: true })
  color?: string;

  @Field({ nullable: true })
  icon?: string;

  @Field(() => Category, { nullable: true })
  parent?: Category;

  @Field(() => [Category], { nullable: true })
  children?: Category[];

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}
