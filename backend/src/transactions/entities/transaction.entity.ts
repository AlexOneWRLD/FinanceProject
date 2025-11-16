import { ObjectType, Field, ID } from '@nestjs/graphql';
import { TransactionType } from '../../common/enums/transaction-type.enum';
import { Category } from '../../categories/entities/category.entity';
import { Project } from '../../projects/entities/project.entity';
import { User } from '../../users/entities/user.entity';

@ObjectType()
export class Transaction {
  @Field(() => ID)
  id: string;

  @Field(() => TransactionType)
  type: TransactionType;

  @Field()
  amount: number;

  @Field({ nullable: true })
  description?: string;

  @Field()
  date: Date;

  @Field(() => ID)
  categoryId: string;

  @Field(() => Category)
  category: Category;

  @Field(() => ID, { nullable: true })
  projectId?: string;

  @Field(() => Project, { nullable: true })
  project?: Project;

  @Field(() => ID)
  userId: string;

  @Field(() => User)
  user: User;

  @Field({ nullable: true })
  tags?: string;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}
