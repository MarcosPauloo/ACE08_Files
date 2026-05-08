# Objeto de Domínio puro (sem nenhum acoplamento ao banco)
class Product:
    def __init__(self, id: int, name: str, price: float):
        self.id = id
        self.name = name
        self.price = price

# Data Mapper: traduz entre Product e a tabela 'products'
class ProductMapper:
    def __init__(self, connection):
        self.connection = connection

    def find_by_id(self, product_id: int) -> Product | None:
        cursor = self.connection.cursor()
        cursor.execute(
            'SELECT id, name, price FROM products WHERE id = %s',
            (product_id,)
        )
        row = cursor.fetchone()
        return self._map_to_entity(row) if row else None

    def insert(self, product: Product) -> None:
        cursor = self.connection.cursor()
        cursor.execute(
            'INSERT INTO products (name, price) VALUES (%s, %s)',
            (product.name, product.price)
        )
        self.connection.commit()

    def _map_to_entity(self, row: tuple) -> Product:
        # Converte linha do banco → objeto de domínio
        return Product(id=row[0], name=row[1], price=float(row[2]))