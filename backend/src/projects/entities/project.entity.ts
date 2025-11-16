import { ObjectType, Field, ID } from '@nestjs/graphql';
import { ProjectStatus } from '../../common/enums/project-status.enum';
import { User } from '../../users/entities/user.entity';
import { Transaction } from '../../transactions/entities/transaction.entity';

@ObjectType()
export class Project {
  @Field(() => ID)
  id: string;

  @Field()
  name: string;

  @Field({ nullable: true })
  description?: string;

  @Field(() => ProjectStatus)
  status: ProjectStatus;

  @Field({ nullable: true })
  startDate?: Date;

  @Field({ nullable: true })
  endDate?: Date;

  @Field({ nullable: true })
  budget?: number;

  @Field(() => ID)
  userId: string;

  @Field(() => User)
  user: User;

  @Field(() => [Transaction], { nullable: true })
  transactions?: Transaction[];

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}
