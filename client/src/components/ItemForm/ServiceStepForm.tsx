// Компонент формы для объявлений об услугах (второй шаг)
// Содержит специфичные поля: тип услуги, опыт работы, стоимость и график работы
import type { UseFormReturn } from 'react-hook-form';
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
import { SERVICE_TYPES } from '@/lib/constants';
import { type ServiceItem } from '@/types';

interface ServiceStepFormProps {
  form: UseFormReturn<ServiceItem>;
}

export function ServiceStepForm({ form }: ServiceStepFormProps) {
  const {
    register,
    formState: { errors },
    setValue,
    watch,
  } = form;

  const serviceType = watch('serviceType');

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="serviceType">
          Тип услуги <span className="text-red-500">*</span>
        </Label>
        <Select
          value={serviceType}
          onValueChange={(value) => setValue('serviceType', value)}
        >
          <SelectTrigger id="serviceType">
            <SelectValue placeholder="Выберите тип услуги" />
          </SelectTrigger>
          <SelectContent>
            {SERVICE_TYPES.map((type) => (
              <SelectItem key={type} value={type}>
                {type}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.serviceType && (
          <p className="text-sm text-red-500">{errors.serviceType.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="experience">
          Опыт работы (лет) <span className="text-red-500">*</span>
        </Label>
        <Input
          id="experience"
          type="number"
          placeholder="5"
          {...register('experience', { valueAsNumber: true })}
        />
        {errors.experience && (
          <p className="text-sm text-red-500">{errors.experience.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="cost">
          Стоимость (руб.) <span className="text-red-500">*</span>
        </Label>
        <Input
          id="cost"
          type="number"
          placeholder="50000"
          {...register('cost', { valueAsNumber: true })}
        />
        {errors.cost && (
          <p className="text-sm text-red-500">{errors.cost.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="workSchedule">График работы</Label>
        <Textarea
          id="workSchedule"
          placeholder="Например: Пн-Пт, 9:00-18:00"
          rows={3}
          {...register('workSchedule')}
        />
        {errors.workSchedule && (
          <p className="text-sm text-red-500">{errors.workSchedule.message}</p>
        )}
      </div>
    </div>
  );
}

