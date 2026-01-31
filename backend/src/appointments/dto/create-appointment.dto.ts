import { IsUUID, IsString, IsDateString, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateAppointmentDto {
  @ApiProperty({ example: '550e8400-e29b-41d4-a716-446655440000' })
  @IsUUID()
  doctorId: string;

  @ApiProperty({ example: '2024-12-25T10:00:00Z' })
  @IsDateString()
  date: string;

  @ApiPropertyOptional({ example: 'Regular checkup' })
  @IsOptional()
  @IsString()
  notes?: string;
}

