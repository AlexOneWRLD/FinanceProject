import { ObjectType, Field, ID } from '@nestjs/graphql';
import { ClientType } from '../../common/enums/client-type.enum';

@ObjectType()
export class Client {
  @Field(() => ID)
  id: string;

  @Field()
  name: string;

  @Field({ nullable: true })
  email?: string;

  @Field({ nullable: true })
  phone?: string;

  @Field(() => ClientType)
  type: ClientType;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}
