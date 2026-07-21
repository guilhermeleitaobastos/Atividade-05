// Define estritamente quais são os papéis permitidos no sistema
export type UserRole = 'ADMIN' | 'CLIENTE'

export interface IUser {
  id: number | string
  username: string
  email: string
  role: UserRole
}

export class User implements IUser {
  constructor(
    public id: number | string,
    public username: string,
    public email: string,
    public role: UserRole,
  ) {}
}
