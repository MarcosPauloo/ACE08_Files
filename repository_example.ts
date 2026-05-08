// Modelo simples de Usuario
class User {
  constructor(public id: string, public name: string, public email: string) {}
}

// Conexao/driver abstrato usado pelo repositório
interface DatabaseConnection {
  query(sql: string, params?: any[]): Promise<any[]>;
}

// Interface do Repositório
interface IUserRepository {
  findById(id: string): Promise<User | null>;
  findAll(): Promise<User[]>;
  save(user: User): Promise<void>;
  delete(id: string): Promise<void>;
}

// Implementação concreta (PostgreSQL)
class UserRepositoryPostgres implements IUserRepository {
  constructor(private db: DatabaseConnection) {}

  async findById(id: string): Promise<User | null> {
    const rows = await this.db.query('SELECT * FROM users WHERE id = $1', [id]);
    const row = rows && rows.length ? rows[0] : null;
    return row ? this.mapToUser(row) : null;
  }

  async findAll(): Promise<User[]> {
    const rows = await this.db.query('SELECT * FROM users');
    return (rows || []).map((r: any) => this.mapToUser(r));
  }

  async save(user: User): Promise<void> {
    await this.db.query(
      `INSERT INTO users (id, name, email) VALUES ($1, $2, $3)
       ON CONFLICT (id) DO UPDATE SET name = $2, email = $3`,
      [user.id, user.name, user.email]
    );
  }

  async delete(id: string): Promise<void> {
    await this.db.query('DELETE FROM users WHERE id = $1', [id]);
  }

  private mapToUser(row: any): User {
    return new User(row.id, row.name, row.email);
  }
}

// Serviço de negócio — desconhece o banco!
class UserService {
  constructor(private repo: IUserRepository) {}

  async getUser(id: string): Promise<User> {
    const user = await this.repo.findById(id);
    if (!user) throw new Error('Usuário não encontrado');
    return user;
  }
}