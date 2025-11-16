import {
  PrismaClient,
  UserRole,
  TransactionType,
  ProjectStatus,
  ClientType,
} from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Начало заполнения базы данных...');

  // Создание пользователей
  const hashedPassword = await bcrypt.hash('admin123', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@edufinance.ru' },
    update: {},
    create: {
      email: 'admin@edufinance.ru',
      password: hashedPassword,
      name: 'Администратор',
      role: UserRole.ADMIN,
    },
  });

  const manager = await prisma.user.upsert({
    where: { email: 'manager@edufinance.ru' },
    update: {},
    create: {
      email: 'manager@edufinance.ru',
      password: hashedPassword,
      name: 'Финансовый менеджер',
      role: UserRole.FINANCE_MANAGER,
    },
  });

  console.log('✅ Пользователи созданы');

  // Создание категорий доходов
  const incomeCategories = [
    { name: 'Образовательные программы', color: '#4CAF50', icon: 'school' },
    { name: 'IT-проекты', color: '#2196F3', icon: 'code' },
    { name: 'Консультации', color: '#9C27B0', icon: 'chat' },
    { name: 'Прочие доходы', color: '#00BCD4', icon: 'attach_money' },
  ];

  const createdIncomeCategories = [];
  for (const cat of incomeCategories) {
    const existing = await prisma.category.findFirst({
      where: { name: cat.name, type: TransactionType.INCOME },
    });

    const category =
      existing ||
      (await prisma.category.create({
        data: {
          name: cat.name,
          type: TransactionType.INCOME,
          color: cat.color,
          icon: cat.icon,
        },
      }));
    createdIncomeCategories.push(category);
  }

  // Создание категорий расходов
  const expenseCategories = [
    { name: 'Зарплаты', color: '#F44336', icon: 'payments', parent: null },
    { name: 'Аренда офиса', color: '#FF9800', icon: 'business', parent: null },
    {
      name: 'Коммунальные услуги',
      color: '#FF9800',
      icon: 'bolt',
      parent: null,
    },
    {
      name: 'Офисные расходы',
      color: '#FF9800',
      icon: 'inventory',
      parent: null,
    },
    {
      name: 'Инструменты разработки',
      color: '#E91E63',
      icon: 'build',
      parent: null,
    },
    { name: 'Лицензии ПО', color: '#E91E63', icon: 'verified', parent: null },
    {
      name: 'Материалы для обучения',
      color: '#9C27B0',
      icon: 'menu_book',
      parent: null,
    },
    {
      name: 'Платформы онлайн-обучения',
      color: '#9C27B0',
      icon: 'computer',
      parent: null,
    },
    { name: 'Маркетинг', color: '#607D8B', icon: 'campaign', parent: null },
    {
      name: 'Прочие расходы',
      color: '#795548',
      icon: 'shopping_cart',
      parent: null,
    },
  ];

  const createdExpenseCategories = [];
  for (const cat of expenseCategories) {
    const existing = await prisma.category.findFirst({
      where: { name: cat.name, type: TransactionType.EXPENSE },
    });

    const category =
      existing ||
      (await prisma.category.create({
        data: {
          name: cat.name,
          type: TransactionType.EXPENSE,
          color: cat.color,
          icon: cat.icon,
        },
      }));
    createdExpenseCategories.push(category);
  }

  console.log('✅ Категории созданы');

  // Создание проектов
  const projects = [
    {
      name: 'Разработка платформы онлайн-обучения',
      description: 'Создание полнофункциональной платформы для онлайн-обучения',
      status: ProjectStatus.IN_PROGRESS,
      budget: 500000,
      startDate: new Date('2024-01-01'),
    },
    {
      name: 'Курс по финансовому планированию',
      description: 'Разработка и запуск образовательного курса',
      status: ProjectStatus.IN_PROGRESS,
      budget: 200000,
      startDate: new Date('2024-02-01'),
    },
    {
      name: 'Мобильное приложение для учета финансов',
      description: 'Разработка мобильного приложения',
      status: ProjectStatus.PLANNING,
      budget: 300000,
      startDate: new Date('2024-03-01'),
    },
  ];

  const createdProjects = [];
  for (const proj of projects) {
    const project = await prisma.project.create({
      data: {
        ...proj,
        userId: admin.id,
      },
    });
    createdProjects.push(project);
  }

  console.log('✅ Проекты созданы');

  // Создание транзакций (доходы)
  const incomeTransactions = [
    {
      amount: 150000,
      description: 'Оплата за курс по финансовому планированию',
      category: createdIncomeCategories[0],
      project: createdProjects[1],
      date: new Date('2024-01-15'),
    },
    {
      amount: 200000,
      description: 'Аванс за разработку платформы',
      category: createdIncomeCategories[1],
      project: createdProjects[0],
      date: new Date('2024-01-20'),
    },
    {
      amount: 50000,
      description: 'Консультация по внедрению системы',
      category: createdIncomeCategories[2],
      date: new Date('2024-02-10'),
    },
    {
      amount: 100000,
      description: 'Второй платеж за курс',
      category: createdIncomeCategories[0],
      project: createdProjects[1],
      date: new Date('2024-02-15'),
    },
    {
      amount: 300000,
      description: 'Финальный платеж за платформу',
      category: createdIncomeCategories[1],
      project: createdProjects[0],
      date: new Date('2024-03-01'),
    },
  ];

  for (const trans of incomeTransactions) {
    await prisma.transaction.create({
      data: {
        type: TransactionType.INCOME,
        amount: trans.amount,
        description: trans.description,
        date: trans.date,
        categoryId: trans.category.id,
        projectId: trans.project?.id,
        userId: admin.id,
      },
    });
  }

  // Создание транзакций (расходы)
  const expenseTransactions = [
    {
      amount: 80000,
      description: 'Зарплата за январь',
      category: createdExpenseCategories[0],
      date: new Date('2024-01-31'),
    },
    {
      amount: 50000,
      description: 'Аренда офиса за январь',
      category: createdExpenseCategories[1],
      date: new Date('2024-01-05'),
    },
    {
      amount: 15000,
      description: 'Коммунальные услуги',
      category: createdExpenseCategories[2],
      date: new Date('2024-01-10'),
    },
    {
      amount: 25000,
      description: 'Лицензии на ПО для разработки',
      category: createdExpenseCategories[5],
      project: createdProjects[0],
      date: new Date('2024-01-12'),
    },
    {
      amount: 30000,
      description: 'Материалы для курса',
      category: createdExpenseCategories[6],
      project: createdProjects[1],
      date: new Date('2024-01-18'),
    },
    {
      amount: 20000,
      description: 'Подписка на платформу обучения',
      category: createdExpenseCategories[7],
      project: createdProjects[1],
      date: new Date('2024-01-20'),
    },
    {
      amount: 80000,
      description: 'Зарплата за февраль',
      category: createdExpenseCategories[0],
      date: new Date('2024-02-28'),
    },
    {
      amount: 50000,
      description: 'Аренда офиса за февраль',
      category: createdExpenseCategories[1],
      date: new Date('2024-02-05'),
    },
    {
      amount: 15000,
      description: 'Коммунальные услуги',
      category: createdExpenseCategories[2],
      date: new Date('2024-02-10'),
    },
    {
      amount: 40000,
      description: 'Маркетинговая кампания',
      category: createdExpenseCategories[8],
      date: new Date('2024-02-15'),
    },
    {
      amount: 10000,
      description: 'Офисные расходы',
      category: createdExpenseCategories[3],
      date: new Date('2024-02-20'),
    },
  ];

  for (const trans of expenseTransactions) {
    await prisma.transaction.create({
      data: {
        type: TransactionType.EXPENSE,
        amount: trans.amount,
        description: trans.description,
        date: trans.date,
        categoryId: trans.category.id,
        projectId: trans.project?.id,
        userId: admin.id,
      },
    });
  }

  console.log('✅ Транзакции созданы');

  // Создание клиентов
  const clients = [
    {
      name: 'ООО "ТехноСофт"',
      email: 'info@technosoft.ru',
      phone: '+7 (495) 123-45-67',
      type: ClientType.CORPORATE,
    },
    {
      name: 'Иванов Иван Иванович',
      email: 'ivanov@example.com',
      phone: '+7 (916) 123-45-67',
      type: ClientType.STUDENT,
    },
    {
      name: 'Петрова Мария Сергеевна',
      email: 'petrova@example.com',
      phone: '+7 (916) 234-56-78',
      type: ClientType.STUDENT,
    },
    {
      name: 'ООО "БизнесКонсалт"',
      email: 'contact@bizconsult.ru',
      phone: '+7 (495) 234-56-78',
      type: ClientType.CORPORATE,
    },
  ];

  for (const client of clients) {
    const existing = await prisma.client.findFirst({
      where: { email: client.email },
    });

    if (!existing) {
      await prisma.client.create({
        data: client,
      });
    }
  }

  console.log('✅ Клиенты созданы');

  console.log('🎉 База данных успешно заполнена!');
  console.log('\n📝 Тестовые учетные данные:');
  console.log('   Email: admin@edufinance.ru');
  console.log('   Password: admin123');
  console.log('\n   Email: manager@edufinance.ru');
  console.log('   Password: admin123');
}

main()
  .catch((e) => {
    console.error('❌ Ошибка при заполнении базы данных:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
