# Inventra Database Design

## 1. Overview

Inventra uses a relational database design to store and manage school
inventory information.

The database is designed around the physical organization of a school:

School
  ↓
Building
  ↓
Location
  ↓
Inventory

The design also supports users, roles, assets, suppliers, transactions,
verification, notifications, and audit records.

PostgreSQL will be used as the primary database management system.

---

## 2. Database Design Goals

The database shall:

- Maintain accurate inventory records.
- Represent the school's building and location hierarchy.
- Support quantity-based inventory.
- Support individually tracked assets.
- Maintain inventory transaction history.
- Support inventory allocation and returns.
- Support physical inventory verification.
- Support supplier management.
- Support role-based access control.
- Maintain audit records.
- Preserve historical information.
- Allow school-wide inventory totals to be calculated from location-level data.
- Support future multi-school expansion.

---

## 3. Core Entities

| Entity | Purpose |
|--------|---------|
| School | Stores school information. |
| User | Stores system user accounts. |
| Role | Defines user roles. |
| Permission | Defines system permissions. |
| Building | Represents school buildings. |
| Location | Represents rooms or other inventory locations. |
| LocationResponsibility | Records users responsible for locations over time. |
| Category | Groups inventory item types. |
| Item | Defines inventory items. |
| Inventory | Stores item quantities at locations. |
| Asset | Represents individually tracked assets. |
| Supplier | Stores supplier information. |
| InventoryTransaction | Records inventory movements and adjustments. |
| Allocation | Records item or asset allocations. |
| Verification | Records physical inventory verification. |
| Notification | Stores system notifications. |
| AuditLog | Records important system activities. |

---

## 4. Entity Relationships

The main relationship structure is:

School
  ↓
Building
  ↓
Location
  ↓
Inventory

Additional relationships exist between users, roles, items, assets,
transactions, allocations, verification records, notifications, and audit
logs.

---

## 5. School Entity

The `School` entity represents a school managed by Inventra.

### Main attributes

| Attribute | Description |
|-----------|-------------|
| id | Unique school identifier. |
| name | School name. |
| address | School address. |
| contactInformation | Relevant contact details. |
| status | Active or inactive status. |
| createdAt | Record creation timestamp. |
| updatedAt | Last modification timestamp. |

### Relationships

School 1 ──────────── * Building

School 1 ──────────── * User

---

## 6. Building Entity

The `Building` entity represents a physical building belonging to a school.

Examples include:

- Main Building
- Science Building
- ICT Building
- Administration Building
- Primary Building

### Main attributes

| Attribute | Description |
|-----------|-------------|
| id | Unique building identifier. |
| schoolId | School to which the building belongs. |
| name | Building name. |
| description | Optional building description. |
| status | Active or inactive status. |
| createdAt | Record creation timestamp. |
| updatedAt | Last modification timestamp. |

### Relationships

School 1 ──────────── * Building

Building 1 ──────────── * Location

---

## 7. Location Entity

The `Location` entity represents a specific inventory location inside a
building.

Examples include:

- Grade 10-A
- Grade 10-B
- Library
- Physics Laboratory
- Chemistry Laboratory
- IT Laboratory
- Principal's Office

### Main attributes

| Attribute | Description |
|-----------|-------------|
| id | Unique location identifier. |
| buildingId | Building containing the location. |
| name | Location name. |
| locationType | Type of location. |
| status | Active or inactive status. |
| createdAt | Record creation timestamp. |
| updatedAt | Last modification timestamp. |

### Relationships

Building 1 ──────────── * Location

Location 1 ──────────── * Inventory

Location 1 ──────────── * LocationResponsibility

---

## 8. Location Responsibility Entity

The `LocationResponsibility` entity records which user is responsible for
managing a particular inventory location.

This allows Inventra to preserve responsibility history when the responsible
person changes.

Example:

IT Laboratory

2026
    IT Teacher A

2027
    IT Teacher B

### Main attributes

| Attribute | Description |
|-----------|-------------|
| id | Unique responsibility identifier. |
| locationId | Related inventory location. |
| userId | Responsible user. |
| startDate | Date responsibility began. |
| endDate | Date responsibility ended, if applicable. |
| status | Current or historical responsibility status. |
| createdAt | Record creation timestamp. |

### Relationships

Location 1 ──────────── * LocationResponsibility

User 1 ──────────── * LocationResponsibility

---

## 9. Category Entity

The `Category` entity groups related inventory items.

Examples:

- Furniture
- ICT Equipment
- Laboratory Equipment
- Library Resources
- Stationery
- Sports Equipment
- Electrical Equipment

### Main attributes

| Attribute | Description |
|-----------|-------------|
| id | Unique category identifier. |
| name | Category name. |
| description | Category description. |
| status | Active or inactive status. |
| createdAt | Record creation timestamp. |
| updatedAt | Last modification timestamp. |

### Relationship

Category 1 ──────────── * Item

---

## 10. Item Entity

The `Item` entity defines a type of inventory item.

Examples:

- Chair
- Table
- Computer
- Laptop
- Printer
- Pen
- Projector

An item represents the definition of a thing rather than its quantity at a
specific location.

### Main attributes

| Attribute | Description |
|-----------|-------------|
| id | Unique item identifier. |
| categoryId | Category to which the item belongs. |
| name | Item name. |
| description | Item description. |
| trackingType | Quantity-based or asset-based. |
| unit | Unit of measurement where applicable. |
| minimumStockLevel | Optional minimum stock threshold. |
| status | Active or inactive status. |
| createdAt | Record creation timestamp. |
| updatedAt | Last modification timestamp. |

---

## 11. Inventory Entity

The `Inventory` entity represents the quantity of an item available at a
specific location.

This is central to Inventra's location-based inventory model.

### Main attributes

| Attribute | Description |
|-----------|-------------|
| id | Unique inventory record identifier. |
| locationId | Location containing the inventory. |
| itemId | Inventory item. |
| quantity | Current quantity at the location. |
| createdAt | Record creation timestamp. |
| updatedAt | Last modification timestamp. |

### Relationships

Location 1 ──────────── * Inventory

Item 1 ──────────── * Inventory

A suitable uniqueness constraint shall prevent duplicate inventory records
for the same item at the same location.

Conceptually:

UNIQUE(locationId, itemId)

---

## 12. School-Wide Inventory Totals

Inventra shall calculate higher-level totals from location-level inventory.

Example:

Library
  Chairs = 20

Science Lab
  Chairs = 25

IT Lab
  Chairs = 30

Grade 10-A
  Chairs = 30

School-wide total:

20 + 25 + 30 + 30 = 105 chairs

The system shall calculate totals from inventory records instead of storing
separate manually editable school-wide totals.

---

## 13. Asset Entity

The `Asset` entity represents an individually tracked physical asset.

Examples include:

- Computer
- Laptop
- Projector
- Printer
- Specialized laboratory equipment

### Main attributes

| Attribute | Description |
|-----------|-------------|
| id | Unique database identifier. |
| assetTag | Unique Inventra asset identifier. |
| itemId | Item type. |
| locationId | Current location. |
| serialNumber | Manufacturer serial number where available. |
| condition | Current physical condition. |
| status | Current lifecycle status. |
| purchaseDate | Purchase date where available. |
| purchasePrice | Purchase price where available. |
| supplierId | Supplier where applicable. |
| notes | Additional information. |
| createdAt | Record creation timestamp. |
| updatedAt | Last modification timestamp. |

Each asset tag shall be unique.

---

## 14. Supplier Entity

The `Supplier` entity stores supplier information.

### Main attributes

| Attribute | Description |
|-----------|-------------|
| id | Unique supplier identifier. |
| name | Supplier name. |
| contactPerson | Contact person. |
| phone | Contact telephone number. |
| email | Email address. |
| address | Supplier address. |
| status | Active or inactive status. |
| createdAt | Record creation timestamp. |
| updatedAt | Last modification timestamp. |

A supplier may provide multiple items, and an item may have multiple
suppliers.

---

## 15. User Entity

The `User` entity stores users who access Inventra.

### Main attributes

| Attribute | Description |
|-----------|-------------|
| id | Unique user identifier. |
| schoolId | School associated with the user. |
| roleId | Assigned role. |
| name | User's name. |
| email | Login email or username. |
| passwordHash | Securely hashed password. |
| status | Active or inactive status. |
| createdAt | Account creation timestamp. |
| updatedAt | Last modification timestamp. |

Passwords shall never be stored as plain text.

---

## 16. Role Entity

The `Role` entity defines user responsibilities.

Initial roles include:

- System Administrator
- School Administrator
- Building Manager
- Location Manager
- Viewer

### Main attributes

| Attribute | Description |
|-----------|-------------|
| id | Unique role identifier. |
| name | Role name. |
| description | Role description. |
| createdAt | Creation timestamp. |
| updatedAt | Modification timestamp. |

---

## 17. Permission Entity

The `Permission` entity represents individual system permissions.

Examples:

- inventory.create
- inventory.update
- inventory.view
- inventory.verify
- users.manage
- reports.view
- audit.view

Roles may have multiple permissions.

---

## 18. Inventory Transaction Entity

The `InventoryTransaction` entity records changes to inventory.

Possible transaction types include:

- RECEIPT
- TRANSFER
- ALLOCATION
- RETURN
- ADJUSTMENT
- DISPOSAL

### Main attributes

| Attribute | Description |
|-----------|-------------|
| id | Unique transaction identifier. |
| itemId | Related inventory item. |
| assetId | Related asset where applicable. |
| sourceLocationId | Source location where applicable. |
| destinationLocationId | Destination location where applicable. |
| transactionType | Type of inventory operation. |
| quantity | Quantity involved where applicable. |
| reason | Reason for the transaction. |
| performedBy | User performing the operation. |
| transactionDate | Date and time of transaction. |
| createdAt | Record creation timestamp. |

Transactions preserve historical inventory activity.

---

## 19. Allocation Entity

The `Allocation` entity records inventory allocated to a person,
department, or location.

### Main attributes

| Attribute | Description |
|-----------|-------------|
| id | Unique allocation identifier. |
| itemId | Allocated item. |
| assetId | Allocated asset where applicable. |
| quantity | Allocated quantity where applicable. |
| allocatedFrom | Source location. |
| allocatedTo | Recipient or destination. |
| allocatedBy | User performing allocation. |
| allocatedAt | Allocation date and time. |
| returnedAt | Return date where applicable. |
| status | Active or returned. |

---

## 20. Verification Entity

The `Verification` entity stores physical inventory verification results.

### Main attributes

| Attribute | Description |
|-----------|-------------|
| id | Unique verification identifier. |
| locationId | Location being verified. |
| itemId | Item being verified. |
| recordedQuantity | Quantity recorded by the system. |
| verifiedQuantity | Physically verified quantity. |
| discrepancy | Difference between recorded and verified quantities. |
| notes | Verification notes. |
| verifiedBy | User performing verification. |
| verifiedAt | Verification date and time. |
| status | Verification result/status. |

---

## 21. Notification Entity

The `Notification` entity stores system notifications.

Examples:

- Low stock
- Verification required
- Inventory discrepancy
- Asset requiring attention

### Main attributes

| Attribute | Description |
|-----------|-------------|
| id | Unique notification identifier. |
| userId | Recipient user. |
| type | Notification type. |
| title | Notification title. |
| message | Notification message. |
| isRead | Whether the notification has been viewed. |
| createdAt | Creation timestamp. |

---

## 22. AuditLog Entity

The `AuditLog` entity records important system activities.

### Main attributes

| Attribute | Description |
|-----------|-------------|
| id | Unique audit record identifier. |
| userId | User who performed the action. |
| action | Action performed. |
| entityType | Type of affected entity. |
| entityId | Identifier of affected entity. |
| previousValue | Previous value where applicable. |
| newValue | New value where applicable. |
| ipAddress | Request origin where appropriate and permitted. |
| createdAt | Date and time of activity. |

Audit records shall be append-oriented and shall not normally be modified
through application functionality.

---

## 23. Referential Integrity

Foreign key relationships shall be used to maintain valid relationships
between entities.

Examples:

Building.schoolId → School.id

Location.buildingId → Building.id

Inventory.locationId → Location.id

Inventory.itemId → Item.id

Invalid references shall not be accepted.

---

## 24. Soft Deletion

Important master data shall generally use status-based deactivation rather
than physical deletion.

For example:

status = ACTIVE

status = INACTIVE

This allows historical transactions to continue referencing previously used
records.

Examples include:

- Users
- Buildings
- Locations
- Categories
- Items
- Suppliers

---

## 25. Data Integrity Rules

The database shall enforce appropriate integrity rules.

Examples include:

- Unique asset tags.
- Unique user email addresses where applicable.
- Unique inventory records per location and item.
- Valid foreign-key relationships.
- Non-negative quantities where applicable.
- Valid transaction relationships.
- Required fields.
- Valid status values.
- Valid tracking types.

---

## 26. Indexing Strategy

Indexes shall be created for frequently searched or referenced fields.

Potential indexes include:

- User email
- Building school ID
- Location building ID
- Inventory location ID
- Inventory item ID
- Asset asset tag
- Asset serial number
- Transaction date
- Audit log user ID
- Audit log entity ID

Indexes shall be reviewed based on actual application query patterns.

---

## 27. Future Multi-School Support

Although the initial deployment may focus on a single school, the schema
includes a `School` entity.

This allows future support for multiple schools without requiring a complete
database redesign.

---

## 28. Database Design Principles

The Inventra database follows these principles:

1. Data integrity.
2. Normalization.
3. Traceability.
4. Historical preservation.
5. Location-based organization.
6. Flexible inventory tracking.
7. Calculated school-wide totals.
8. Security.
9. Extensibility.
10. Maintainability.




---

## 29. Entity Relationship Diagram

The following diagram represents the relationships between the main
Inventra database entities.

```mermaid
erDiagram

    SCHOOL ||--o{ BUILDING : contains
    SCHOOL ||--o{ USER : has

    BUILDING ||--o{ LOCATION : contains

    LOCATION ||--o{ LOCATION_RESPONSIBILITY : has
    USER ||--o{ LOCATION_RESPONSIBILITY : responsible_for

    CATEGORY ||--o{ ITEM : contains

    LOCATION ||--o{ INVENTORY : stores
    ITEM ||--o{ INVENTORY : appears_in

    ITEM ||--o{ ASSET : has
    LOCATION ||--o{ ASSET : contains

    SUPPLIER }o--o{ ITEM : supplies

    ROLE ||--o{ USER : assigned_to
    ROLE }o--o{ PERMISSION : has

    ITEM ||--o{ INVENTORY_TRANSACTION : involved_in
    ASSET ||--o{ INVENTORY_TRANSACTION : involved_in

    LOCATION ||--o{ INVENTORY_TRANSACTION : source
    LOCATION ||--o{ INVENTORY_TRANSACTION : destination

    USER ||--o{ INVENTORY_TRANSACTION : performs

    ITEM ||--o{ ALLOCATION : allocated
    ASSET ||--o{ ALLOCATION : allocated

    LOCATION ||--o{ VERIFICATION : verified
    ITEM ||--o{ VERIFICATION : checked
    USER ||--o{ VERIFICATION : performs

    USER ||--o{ NOTIFICATION : receives
    USER ||--o{ AUDIT_LOG : performs

    SCHOOL {
        uuid id PK
        string name
        string address
        string contactInformation
        string status
        datetime createdAt
        datetime updatedAt
    }

    BUILDING {
        uuid id PK
        uuid schoolId FK
        string name
        string description
        string status
        datetime createdAt
        datetime updatedAt
    }

    LOCATION {
        uuid id PK
        uuid buildingId FK
        string name
        string locationType
        string status
        datetime createdAt
        datetime updatedAt
    }

    LOCATION_RESPONSIBILITY {
        uuid id PK
        uuid locationId FK
        uuid userId FK
        date startDate
        date endDate
        string status
        datetime createdAt
    }

    CATEGORY {
        uuid id PK
        string name
        string description
        string status
        datetime createdAt
        datetime updatedAt
    }

    ITEM {
        uuid id PK
        uuid categoryId FK
        string name
        string description
        string trackingType
        string unit
        int minimumStockLevel
        string status
        datetime createdAt
        datetime updatedAt
    }

    INVENTORY {
        uuid id PK
        uuid locationId FK
        uuid itemId FK
        int quantity
        datetime createdAt
        datetime updatedAt
    }

    ASSET {
        uuid id PK
        string assetTag UK
        uuid itemId FK
        uuid locationId FK
        string serialNumber
        string condition
        string status
        date purchaseDate
        decimal purchasePrice
        uuid supplierId FK
        string notes
        datetime createdAt
        datetime updatedAt
    }

    SUPPLIER {
        uuid id PK
        string name
        string contactPerson
        string phone
        string email
        string address
        string status
        datetime createdAt
        datetime updatedAt
    }

    USER {
        uuid id PK
        uuid schoolId FK
        uuid roleId FK
        string name
        string email UK
        string passwordHash
        string status
        datetime createdAt
        datetime updatedAt
    }

    ROLE {
        uuid id PK
        string name
        string description
        datetime createdAt
        datetime updatedAt
    }

    PERMISSION {
        uuid id PK
        string name UK
        string description
        datetime createdAt
        datetime updatedAt
    }

    INVENTORY_TRANSACTION {
        uuid id PK
        uuid itemId FK
        uuid assetId FK
        uuid sourceLocationId FK
        uuid destinationLocationId FK
        uuid performedBy FK
        string transactionType
        int quantity
        string reason
        datetime transactionDate
        datetime createdAt
    }

    ALLOCATION {
        uuid id PK
        uuid itemId FK
        uuid assetId FK
        int quantity
        uuid allocatedFrom FK
        string allocatedTo
        uuid allocatedBy FK
        datetime allocatedAt
        datetime returnedAt
        string status
    }

    VERIFICATION {
        uuid id PK
        uuid locationId FK
        uuid itemId FK
        int recordedQuantity
        int verifiedQuantity
        int discrepancy
        string notes
        uuid verifiedBy FK
        datetime verifiedAt
        string status
    }

    NOTIFICATION {
        uuid id PK
        uuid userId FK
        string type
        string title
        string message
        boolean isRead
        datetime createdAt
    }

    AUDIT_LOG {
        uuid id PK
        uuid userId FK
        string action
        string entityType
        uuid entityId
        string previousValue
        string newValue
        string ipAddress
        datetime createdAt
    }