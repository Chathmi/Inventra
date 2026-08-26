# Inventra System Architecture

## 1. Overview

Inventra is a bilingual web-based school inventory management system
designed to manage, track, and monitor school assets and resources.

The system organizes inventory according to the school's physical structure,
including buildings and individual locations such as classrooms, laboratories,
libraries, offices, and other facilities.

Inventra follows a layered client-server architecture that separates the
user interface, application logic, and persistent data storage.

The initial system supports Sinhala and English while using a localization
architecture that allows additional languages to be introduced in future
releases.

## 2. Architectural Goals

The architecture is designed to achieve the following goals:

- Maintain a clear separation of frontend, backend, and database responsibilities.
- Support secure role-based access to inventory information.
- Maintain accurate relationships between schools, buildings, locations,
  inventory, and transactions.
- Support both quantity-based inventory and individually tracked assets.
- Provide reliable inventory calculations and school-wide totals.
- Support bilingual operation using Sinhala and English.
- Allow additional languages to be introduced without changing core business logic.
- Provide a maintainable and testable codebase.
- Support future expansion of the system.
- Maintain a clear development history through Git and GitHub.

## 3. High-Level Architecture

Inventra will use a three-layer client-server architecture.

```text
┌─────────────────────────────────────────────┐
│                  FRONTEND                   │
│                                             │
│             React + TypeScript              │
│                                             │
│  User Interface • Forms • Dashboards        │
│  Reports • Inventory Views • Localization   │
└──────────────────────┬──────────────────────┘
                       │
                       │ HTTPS / REST API
                       │
┌──────────────────────▼──────────────────────┐
│                   BACKEND                   │
│                                             │
│              Node.js + Express              │
│                                             │
│ Authentication • Authorization              │
│ Business Logic • Validation • API           │
└──────────────────────┬──────────────────────┘
                       │
                       │ Database Access
                       │
┌──────────────────────▼──────────────────────┐
│                  DATABASE                   │
│                                             │
│                 PostgreSQL                  │
│                                             │
│ Users • Roles • Buildings • Locations       │
│ Items • Assets • Transactions • Suppliers   │
└─────────────────────────────────────────────┘