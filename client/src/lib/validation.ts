import { z } from 'zod';

export const baseStepSchema = z.object({
  name: z.string().min(3, 'Название должно содержать минимум 3 символа'),
  description: z.string().min(10, 'Описание должно содержать минимум 10 символов'),
  location: z.string().min(2, 'Укажите локацию'),
  image: z.url('Введите корректный URL изображения').optional().or(z.literal('')),
  type: z.enum(['Недвижимость', 'Авто', 'Услуги'], {
    message: 'Выберите категорию',
  }),
});

export const realEstateStepSchema = z.object({
  propertyType: z.string().min(1, 'Выберите тип недвижимости'),
  area: z.number({ message: 'Укажите площадь' }).positive('Площадь должна быть положительной'),
  rooms: z.number({ message: 'Укажите количество комнат' }).int().positive('Количество комнат должно быть положительным'),
  price: z.number({ message: 'Укажите цену' }).positive('Цена должна быть положительной'),
});

export const autoStepSchema = z.object({
  brand: z.string().min(1, 'Выберите марку'),
  model: z.string().min(1, 'Укажите модель'),
  year: z.number({ message: 'Укажите год выпуска' })
    .int()
    .min(1900, 'Год должен быть не менее 1900')
    .max(new Date().getFullYear() + 1, `Год не может быть больше ${new Date().getFullYear() + 1}`),
  mileage: z.number().int().nonnegative('Пробег не может быть отрицательным').optional(),
});

export const serviceStepSchema = z.object({
  serviceType: z.string().min(1, 'Выберите тип услуги'),
  experience: z.number({ message: 'Укажите опыт работы' })
    .int()
    .nonnegative('Опыт работы не может быть отрицательным')
    .max(100, 'Опыт работы не может превышать 100 лет'),
  cost: z.number({ message: 'Укажите стоимость' }).positive('Стоимость должна быть положительной'),
  workSchedule: z.string().optional(),
});

export const realEstateFormSchema = baseStepSchema.extend(realEstateStepSchema.shape);

export const autoFormSchema = baseStepSchema.extend(autoStepSchema.shape);

export const serviceFormSchema = baseStepSchema.extend(serviceStepSchema.shape);

export const itemFormSchema = z.discriminatedUnion('type', [
  realEstateFormSchema,
  autoFormSchema,
  serviceFormSchema,
]);

export type BaseStepData = z.infer<typeof baseStepSchema>;
export type RealEstateStepData = z.infer<typeof realEstateStepSchema>;
export type AutoStepData = z.infer<typeof autoStepSchema>;
export type ServiceStepData = z.infer<typeof serviceStepSchema>;

