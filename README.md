# Code Examples: Architectural Patterns

This repository contains examples of different architectural and design patterns implemented in TypeScript and Python.

## Prerequisites

To run these examples, you will need the following installed on your machine:
- [Node.js](https://nodejs.org/) (for running TypeScript files)
- [Python 3](https://www.python.org/) (for running Python files)

## Setup

### 1. TypeScript Setup (Node.js)
The TypeScript files can be run directly using `ts-node`. You can install it globally or run it via `npx`.

To make sure you have the required packages, you can install `ts-node` and `typescript` globally (optional):
```bash
npm install -g ts-node typescript
```

### 2. Python Setup
No additional setup is required for the Python file as it only uses standard libraries and no external dependencies. 

## How to Run

### CQRS Pattern Example
File: `cqrs_example.ts`
This file demonstrates the Command Query Responsibility Segregation (CQRS) pattern.

Run with:
```bash
npx ts-node cqrs_example.ts
```

### Repository Pattern Example
File: `repository_example.ts`
This file demonstrates the Repository pattern, abstracting database interactions.

Run with:
```bash
npx ts-node repository_example.ts
```

### Data Mapper Pattern Example
File: `data_mapper_example.py`
This file demonstrates the Data Mapper pattern, mapping database rows to domain objects.

Run with:
```bash
python3 data_mapper_example.py
```

> **Note:** These files are structural examples intended for educational purposes. Running them might not produce console outputs unless you add specific `console.log()` or `print()` statements to instantiate the classes and test their methods.
