import { InputType, Field } from '@nestjs/graphql';
import { IsOptional, IsString, IsEnum, IsEmail } from 'class-validator';
import { UserRole } from '../../common/enums/user-role.enum';

@InputType()
export class UpdateUserInput {
  @Field({ nullable: true })
  @IsOptional()
  @IsEmail()
  email?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  name?: string;

  @Field(() => UserRole, { nullable: true })
  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole;
}
