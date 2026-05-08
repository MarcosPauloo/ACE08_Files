# Exemplos de Código: Padrões Arquiteturais

Este repositório contém exemplos de diferentes padrões de projeto e arquitetura implementados em TypeScript e Python.

## Pré-requisitos

Para rodar estes exemplos, você precisará ter os seguintes itens instalados na sua máquina:
- [Node.js](https://nodejs.org/) (para rodar os arquivos TypeScript)
- [Python 3](https://www.python.org/) (para rodar os arquivos Python)

## Configuração

### 1. Configuração do TypeScript (Node.js)
Os arquivos TypeScript podem ser executados diretamente usando o `ts-node`. Você pode instalá-lo globalmente ou executá-lo via `npx`.

Para garantir que você tenha os pacotes necessários, você pode instalar o `ts-node` e o `typescript` globalmente (opcional):
```bash
npm install -g ts-node typescript
```

### 2. Configuração do Python
Nenhuma configuração adicional é necessária para o arquivo Python, pois ele utiliza apenas bibliotecas padrão e não possui dependências externas.

## Como Executar

### Exemplo do Padrão CQRS
Arquivo: `cqrs_example.ts`
Este arquivo demonstra o padrão Command Query Responsibility Segregation (CQRS).

Execute com:
```bash
npx ts-node cqrs_example.ts
```

### Exemplo do Padrão Repository
Arquivo: `repository_example.ts`
Este arquivo demonstra o padrão Repository, abstraindo as interações com o banco de dados.

Execute com:
```bash
npx ts-node repository_example.ts
```

### Exemplo do Padrão Data Mapper
Arquivo: `data_mapper_example.py`
Este arquivo demonstra o padrão Data Mapper, mapeando linhas do banco de dados para objetos de domínio.

Execute com:
```bash
python3 data_mapper_example.py
```

> **Nota:** Estes arquivos são exemplos estruturais com propósitos educacionais. Executá-los pode não produzir saídas no console, a menos que você adicione declarações `console.log()` ou `print()` específicas para instanciar as classes e testar seus métodos.
