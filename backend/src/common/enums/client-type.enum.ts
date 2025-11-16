import { registerEnumType } from '@nestjs/graphql';

export enum ClientType {
  STUDENT = 'STUDENT',
  CORPORATE = 'CORPORATE',
}

registerEnumType(ClientType, {
  name: 'ClientType',
  description: 'Тип клиента',
});
