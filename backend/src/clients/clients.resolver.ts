import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { ClientsService } from './clients.service';
import { Client } from './entities/client.entity';
import { CreateClientInput } from './dto/create-client.input';
import { UpdateClientInput } from './dto/update-client.input';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { ClientType } from '../common/enums/client-type.enum';

@Resolver(() => Client)
@UseGuards(JwtAuthGuard)
export class ClientsResolver {
  constructor(private readonly clientsService: ClientsService) {}

  @Mutation(() => Client)
  createClient(
    @Args('createClientInput') createClientInput: CreateClientInput,
  ) {
    return this.clientsService.create(createClientInput);
  }

  @Query(() => [Client], { name: 'clients' })
  findAll(
    @Args('type', { type: () => ClientType, nullable: true }) type?: ClientType,
  ) {
    return this.clientsService.findAll(type);
  }

  @Query(() => Client, { name: 'client' })
  findOne(@Args('id') id: string) {
    return this.clientsService.findOne(id);
  }

  @Mutation(() => Client)
  updateClient(
    @Args('id') id: string,
    @Args('updateClientInput') updateClientInput: UpdateClientInput,
  ) {
    return this.clientsService.update(id, updateClientInput);
  }

  @Mutation(() => Client)
  removeClient(@Args('id') id: string) {
    return this.clientsService.remove(id);
  }
}
