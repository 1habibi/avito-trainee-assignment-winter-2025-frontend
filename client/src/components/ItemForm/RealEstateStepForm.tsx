// Компонент формы для объявлений о недвижимости (второй шаг)
// Содержит специфичные поля: тип недвижимости, площадь, количество комнат и цена
import { type UseFormReturn } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { PROPERTY_TYPES } from '@/lib/constants';
import { type RealEstateItem } from '@/types';

interface RealEstateStepFormProps {
  form: UseFormReturn<RealEstateItem>;
}

export function RealEstateStepForm({ form }: RealEstateStepFormProps) {
  const {
    register,
    formState: { errors },
    setValue,
    watch,
  } = form;

  const propertyType = watch('propertyType');

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="propertyType">
          Тип недвижимости <span className="text-red-500">*</span>
        </Label>
        <Select
          value={propertyType}
          onValueChange={(value) => setValue('propertyType', value)}
        >
          <SelectTrigger id="propertyType">
            <SelectValue placeholder="Выберите тип" />
          </SelectTrigger>
          <SelectContent>
            {PROPERTY_TYPES.map((type) => (
              <SelectItem key={type} value={type}>
                {type}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.propertyType && (
          <p className="text-sm text-red-500">{errors.propertyType.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="area">
          Площадь (кв. м) <span className="text-red-500">*</span>
        </Label>
        <Input
          id="area"
          type="number"
          step="0.01"
          placeholder="100"
          {...register('area', { valueAsNumber: true })}
        />
        {errors.area && (
          <p className="text-sm text-red-500">{errors.area.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="rooms">
          Количество комнат <span className="text-red-500">*</span>
        </Label>
        <Input
          id="rooms"
          type="number"
          placeholder="3"
          {...register('rooms', { valueAsNumber: true })}
        />
        {errors.rooms && (
          <p className="text-sm text-red-500">{errors.rooms.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="price">
          Цена (руб.) <span className="text-red-500">*</span>
        </Label>
        <Input
          id="price"
          type="number"
          placeholder="15000000"
          {...register('price', { valueAsNumber: true })}
        />
        {errors.price && (
          <p className="text-sm text-red-500">{errors.price.message}</p>
        )}
      </div>
    </div>
  );
}

