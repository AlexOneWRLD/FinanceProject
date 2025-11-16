import { InputType, Field } from '@nestjs/graphql';
import { IsString, IsEmail, IsOptional, IsEnum } from 'class-validator';
import { ClientType } from '../../common/enums/client-type.enum';

@InputType()
export class CreateClientInput {
  @Field()
  @IsString()
  name: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsEmail()
  email?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  phone?: string;

  @Field(() => ClientType)
  @IsEnum(ClientType)
  type: ClientType;
}
