import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateClientInput } from './dto/create-client.input';
import { UpdateClientInput } from './dto/update-client.input';
import { ClientType } from '@prisma/client';

@Injectable()
export class ClientsService {
  constructor(private prisma: PrismaService) {}

  async create(createClientInput: CreateClientInput) {
    return this.prisma.client.create({
      data: createClientInput,
    });
  }

  async findAll(type?: ClientType) {
    const where = type ? { type } : {};
    return this.prisma.client.findMany({
      where,
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string) {
    const client = await this.prisma.client.findUnique({
      where: { id },
      include: {
        payments: {
          orderBy: {
            date: 'desc',
          },
          take: 10,
        },
        contracts: {
          orderBy: {
            startDate: 'desc',
          },
          take: 10,
        },
      },
    });

    if (!client) {
      throw new NotFoundException(`Client with ID ${id} not found`);
    }

    return client;
  }

  async update(id: string, updateClientInput: UpdateClientInput) {
    await this.findOne(id);

    return this.prisma.client.update({
      where: { id },
      data: updateClientInput,
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.client.delete({
      where: { id },
    });
  }

  async getStats() {
    const [total, students, corporate] = await Promise.all([
      this.prisma.client.count(),
      this.prisma.client.count({ where: { type: ClientType.STUDENT } }),
      this.prisma.client.count({ where: { type: ClientType.CORPORATE } }),
    ]);

    return {
      total,
      students,
      corporate,
    };
  }
}
