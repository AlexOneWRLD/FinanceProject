import { Module } from '@nestjs/common';
import { ClientsService } from './clients.service';
import { ClientsResolver } from './clients.resolver';
import { PrismaService } from '../prisma.service';

@Module({
  providers: [ClientsResolver, ClientsService, PrismaService],
  exports: [ClientsService],
})
export class ClientsModule {}
