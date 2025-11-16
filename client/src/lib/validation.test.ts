import { describe, it, expect } from 'vitest';
import {
  baseStepSchema,
  realEstateStepSchema,
  autoStepSchema,
  serviceStepSchema,
} from './validation';

describe('Validation Schemas', () => {
  describe('baseStepSchema', () => {
    it('должна валидировать корректные базовые данные', () => {
      const validData = {
        name: 'Тестовое объявление',
        description: 'Подробное описание объявления',
        location: 'Москва',
        type: 'Недвижимость' as const,
        image: 'https://example.com/image.jpg',
      };

      const result = baseStepSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });

    it('должна отклонять короткое название', () => {
      const invalidData = {
        name: 'Аб', // менее 3 символов
        description: 'Подробное описание',
        location: 'Москва',
        type: 'Авто' as const,
      };

      const result = baseStepSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toContain('минимум 3 символа');
      }
    });

    it('должна отклонять короткое описание', () => {
      const invalidData = {
        name: 'Название',
        description: 'Короткое', // менее 10 символов
        location: 'Москва',
        type: 'Услуги' as const,
      };

      const result = baseStepSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });

    it('должна принимать пустую строку для изображения', () => {
      const validData = {
        name: 'Название',
        description: 'Подробное описание',
        location: 'Москва',
        type: 'Авто' as const,
        image: '',
      };

      const result = baseStepSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });
  });

  describe('realEstateStepSchema', () => {
    it('должна валидировать корректные данные недвижимости', () => {
      const validData = {
        propertyType: 'Квартира',
        area: 100,
        rooms: 3,
        price: 15000000,
      };

      const result = realEstateStepSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });

    it('должна отклонять отрицательную площадь', () => {
      const invalidData = {
        propertyType: 'Квартира',
        area: -50,
        rooms: 3,
        price: 15000000,
      };

      const result = realEstateStepSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });

    it('должна отклонять отрицательное количество комнат', () => {
      const invalidData = {
        propertyType: 'Квартира',
        area: 100,
        rooms: -1,
        price: 15000000,
      };

      const result = realEstateStepSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });
  });

  describe('autoStepSchema', () => {
    it('должна валидировать корректные данные авто', () => {
      const validData = {
        brand: 'Toyota',
        model: 'Camry',
        year: 2020,
        mileage: 15000,
      };

      const result = autoStepSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });

    it('должна принимать данные без пробега', () => {
      const validData = {
        brand: 'BMW',
        model: 'X5',
        year: 2023,
      };

      const result = autoStepSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });

    it('должна отклонять год меньше 1900', () => {
      const invalidData = {
        brand: 'Toyota',
        model: 'Camry',
        year: 1899,
      };

      const result = autoStepSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });

    it('должна отклонять отрицательный пробег', () => {
      const invalidData = {
        brand: 'Toyota',
        model: 'Camry',
        year: 2020,
        mileage: -1000,
      };

      const result = autoStepSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });
  });

  describe('serviceStepSchema', () => {
    it('должна валидировать корректные данные услуг', () => {
      const validData = {
        serviceType: 'Ремонт',
        experience: 5,
        cost: 50000,
        workSchedule: 'Пн-Пт, 9:00-18:00',
      };

      const result = serviceStepSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });

    it('должна принимать данные без графика работы', () => {
      const validData = {
        serviceType: 'Уборка',
        experience: 3,
        cost: 30000,
      };

      const result = serviceStepSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });

    it('должна отклонять отрицательный опыт', () => {
      const invalidData = {
        serviceType: 'Ремонт',
        experience: -2,
        cost: 50000,
      };

      const result = serviceStepSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });

    it('должна отклонять слишком большой опыт (>100 лет)', () => {
      const invalidData = {
        serviceType: 'Ремонт',
        experience: 101,
        cost: 50000,
      };

      const result = serviceStepSchema.safeParse(invalidData);
      expect(result.success).toBe(false);
    });
  });
});

