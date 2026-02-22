import { IsString, IsNotEmpty } from 'class-validator';

export class CreateScanDto {
  @IsString()
  @IsNotEmpty()
  url: string;
}
