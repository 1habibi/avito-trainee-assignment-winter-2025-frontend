// Компонент формы для объявлений об автомобилях (второй шаг)
// Содержит специфичные поля: марка, модель, год выпуска и пробег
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
import { CAR_BRANDS } from '@/lib/constants';
import { type AutoItem } from '@/types';

interface AutoStepFormProps {
  form: UseFormReturn<AutoItem>;
}

export function AutoStepForm({ form }: AutoStepFormProps) {
  const {
    register,
    formState: { errors },
    setValue,
    watch,
  } = form;

  const brand = watch('brand');

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="brand">
          Марка <span className="text-red-500">*</span>
        </Label>
        <Select
          value={brand}
          onValueChange={(value) => setValue('brand', value)}
        >
          <SelectTrigger id="brand">
            <SelectValue placeholder="Выберите марку" />
          </SelectTrigger>
          <SelectContent>
            {CAR_BRANDS.map((brand) => (
              <SelectItem key={brand} value={brand}>
                {brand}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.brand && (
          <p className="text-sm text-red-500">{errors.brand.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="model">
          Модель <span className="text-red-500">*</span>
        </Label>
        <Input
          id="model"
          placeholder="Например: Camry"
          {...register('model')}
        />
        {errors.model && (
          <p className="text-sm text-red-500">{errors.model.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="year">
          Год выпуска <span className="text-red-500">*</span>
        </Label>
        <Input
          id="year"
          type="number"
          placeholder="2020"
          {...register('year', { valueAsNumber: true })}
        />
        {errors.year && (
          <p className="text-sm text-red-500">{errors.year.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="mileage">Пробег (км)</Label>
        <Input
          id="mileage"
          type="number"
          placeholder="15000"
          {...register('mileage', {
            setValueAs: (v) => v === '' ? undefined : parseInt(v, 10),
          })}
        />
        {errors.mileage && (
          <p className="text-sm text-red-500">{errors.mileage.message}</p>
        )}
      </div>
    </div>
  );
}

