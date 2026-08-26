# Inventra Technology Stack

## Overview

Inventra is a bilingual school inventory management system designed to support efficient management and monitoring of school assets and resources.

## Selected Technologies

| Component       | Technology        | Purpose                                    |
| --------------- | ----------------- | ------------------------------------------ |
| Frontend        | React             | User interface                             |
| Backend         | Node.js + Express | Server-side application and REST APIs      |
| Database        | MySQL             | Relational data storage                    |
| API             | REST API          | Communication between frontend and backend |
| Authentication  | JWT               | User authentication and authorization      |
| Styling         | Tailwind CSS      | User interface styling                     |
| API Testing     | Postman           | API development and testing                |
| Version Control | Git + GitHub      | Source code management                     |

## System Architecture

```text
Users
  |
  v
React Frontend
  |
  | REST API
  v
Node.js + Express Backend
  |
  v
MySQL Database
```

## Database Choice

MySQL was selected because Inventra contains structured and relational data such as users, inventory items, categories, suppliers, stock transactions, allocations, and returns.

A relational database allows these relationships to be represented clearly using tables, primary keys, foreign keys, and constraints.

## Development Approach

The project will be developed incrementally using Git for version control and GitHub for source-code management and project documentation.

Feature development will use separate Git branches where appropriate, with the `main` branch maintained as the stable version of the system.
