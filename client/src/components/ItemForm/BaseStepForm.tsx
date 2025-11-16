// Базовый компонент формы для первого шага создания объявления
// Содержит общие поля: название, описание, локация, фото и выбор категории
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ITEM_TYPES } from '@/lib/constants';
import { type ItemFormData } from '@/types';
import type { UseFormReturn } from 'react-hook-form';

interface BaseStepFormProps {
  form: UseFormReturn<ItemFormData>;
}

export function BaseStepForm({ form }: BaseStepFormProps) {
  const {
    register,
    formState: { errors },
    setValue,
    watch,
  } = form;

  const selectedType = watch('type');

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">
          Название <span className="text-red-500">*</span>
        </Label>
        <Input
          id="name"
          placeholder="Например: Квартира в центре"
          {...register('name')}
        />
        {errors.name && (
          <p className="text-sm text-red-500">{errors.name.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">
          Описание <span className="text-red-500">*</span>
        </Label>
        <Textarea
          id="description"
          placeholder="Подробно опишите объявление"
          rows={5}
          {...register('description')}
        />
        {errors.description && (
          <p className="text-sm text-red-500">{errors.description.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="location">
          Локация <span className="text-red-500">*</span>
        </Label>
        <Input
          id="location"
          placeholder="Например: Москва, ул. Тверская, 1"
          {...register('location')}
        />
        {errors.location && (
          <p className="text-sm text-red-500">{errors.location.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="image">Фото (URL)</Label>
        <Input
          id="image"
          placeholder="https://example.com/image.jpg"
          {...register('image')}
        />
        {errors.image && (
          <p className="text-sm text-red-500">{errors.image.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="type">
          Категория объявления <span className="text-red-500">*</span>
        </Label>
        <Select
          value={selectedType}
          onValueChange={(value) => setValue('type', value as ItemFormData['type'])}
        >
          <SelectTrigger id="type">
            <SelectValue placeholder="Выберите категорию" />
          </SelectTrigger>
          <SelectContent>
            {ITEM_TYPES.map((type) => (
              <SelectItem key={type} value={type}>
                {type}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.type && (
          <p className="text-sm text-red-500">{errors.type.message}</p>
        )}
      </div>
    </div>
  );
}

