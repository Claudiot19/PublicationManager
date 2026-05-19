import { IsEnum, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';
import { Transform } from 'class-transformer';
import { PublicationStatus } from '../schemas/publication.schema';

export class CreatePublicationDto {
  @IsString({ message: 'El titulo debe ser un texto' })
  @IsNotEmpty({ message: 'El titulo es requerido' })
  @MinLength(3, { message: 'El titulo debe tener al menos 3 caracteres' })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  title!: string;

  @IsString({ message: 'La descripcion debe ser un texto' })
  @IsNotEmpty({ message: 'La descripcion es requerida' })
  @MinLength(10, { message: 'La descripcion debe tener al menos 10 caracteres' })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  description!: string;

  @IsString({ message: 'El autor debe ser un texto' })
  @IsNotEmpty({ message: 'El autor es requerido' })
  @MinLength(3, { message: 'El autor debe tener al menos 3 caracteres' })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  author!: string;

  @IsOptional()
  @IsEnum(PublicationStatus, { message: 'El estado debe ser activo o inactivo' })
  status?: PublicationStatus;
}
