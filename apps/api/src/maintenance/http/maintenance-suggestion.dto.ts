import { ApiProperty } from '@nestjs/swagger';
import { Transform, type TransformFnParams } from 'class-transformer';
import { IsString, MaxLength, MinLength } from 'class-validator';

export class SuggestMaintenanceDto {
  @ApiProperty({ minLength: 5, maxLength: 1000 })
  @Transform(({ value }: TransformFnParams): unknown =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @MinLength(5)
  @MaxLength(1000)
  readonly report!: string;
}

export class MaintenanceSuggestionAvailabilityDto {
  @ApiProperty() readonly enabled!: boolean;
}

export class MaintenanceSuggestionDto {
  @ApiProperty() readonly title!: string;
  @ApiProperty({ enum: ['PREVENTIVE', 'CORRECTIVE', 'INSPECTION'] })
  readonly category!: string;
  @ApiProperty({ enum: ['LOW', 'NORMAL', 'HIGH'] }) readonly priority!: string;
  @ApiProperty({ type: String, format: 'date', nullable: true })
  readonly targetDate!: string | null;
}

export class MaintenanceSuggestionResultDto {
  @ApiProperty({ type: MaintenanceSuggestionDto, nullable: true })
  readonly suggestion!: MaintenanceSuggestionDto | null;
}
