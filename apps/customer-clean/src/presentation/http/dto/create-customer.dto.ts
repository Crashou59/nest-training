import { Type } from 'class-transformer';
import {
  IsArray,
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { AddressDto } from './address.dto';

const isStringDecorator = IsString as () => PropertyDecorator;
const isNotEmptyDecorator = IsNotEmpty as () => PropertyDecorator;
const isEmailDecorator = IsEmail as () => PropertyDecorator;
const isOptionalDecorator = IsOptional as () => PropertyDecorator;
const isArrayDecorator = IsArray as () => PropertyDecorator;
const validateNestedDecorator = ValidateNested as (options?: {
  each?: boolean;
}) => PropertyDecorator;
const transformTypeDecorator = Type as (
  typeFunction?: () => typeof AddressDto,
) => PropertyDecorator;

export class CreateCustomerDto {
  @isStringDecorator()
  @isNotEmptyDecorator()
  fullName!: string;

  @isEmailDecorator()
  email!: string;

  @isOptionalDecorator()
  @isArrayDecorator()
  @validateNestedDecorator({ each: true })
  @transformTypeDecorator(() => AddressDto)
  addresses?: AddressDto[];
}
