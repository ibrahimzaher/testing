export interface User {
  id: number;
  email: string;
  name: string;
}
export type CreateUser = Omit<User, 'id'>;
