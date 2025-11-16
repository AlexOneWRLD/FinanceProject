import { InputType, Field, PartialType } from '@nestjs/graphql';
import { CreateClientInput } from './create-client.input';

@InputType()
export class UpdateClientInput extends PartialType(CreateClientInput) {
  @Field({ nullable: true })
  name?: string;
}
