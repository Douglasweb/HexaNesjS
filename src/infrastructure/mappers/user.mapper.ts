import { UserEntity } from '../../domain/user/user.entity';
import { UserResponseDTO } from '../../application/user/dtos/user-response.dto';

export const UserMapper = {
  toDTO(entity: UserEntity): UserResponseDTO {
    return {
      id: entity.id,
      name: entity.name,
      email: entity.email
    } as UserResponseDTO;
  }
};
