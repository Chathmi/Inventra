# Inventra - Software Requirements Specification


## 1. Introduction

### 1.1 Purpose

This Software Requirements Specification (SRS) defines the functional and
non-functional requirements of Inventra, a bilingual school inventory
management system designed to help schools efficiently manage, track, and
monitor their physical assets and resources.

Inventra is designed around a school building and location-based inventory
structure. Inventory can be maintained for classrooms, laboratories, libraries,
offices, staff rooms, stores, and other school facilities. The system provides
school-wide visibility while allowing authorized staff members to manage the
inventory of their assigned locations.

The system supports both Sinhala and English and is designed with a
localization architecture that allows additional languages to be added in the
future.

### 1.2 Scope

Inventra will provide a centralized platform for managing school inventory
throughout its lifecycle.

The system will support:

- School and building management
- Location management
- User and role management
- Assignment of responsible users to locations
- Inventory registration and categorization
- Quantity-based inventory management
- Individually tracked asset management
- Asset identification using asset IDs and serial numbers
- Stock receiving from suppliers
- Inventory transfers between locations
- Item and asset allocation
- Item and asset returns
- Inventory condition tracking
- Inventory adjustments based on physical stock counts
- Inventory movement history
- Supplier management
- Inventory verification
- School-wide and building-wise inventory totals
- Location-wise inventory views
- Dashboards and visual reports
- Sinhala and English language support

Building-level and school-level inventory totals will be calculated
automatically from the inventory maintained at their respective locations.

The system is intended to improve inventory accuracy, accountability,
transparency, and efficiency while reducing manual inventory management work.

### 1.3 Intended Users

Inventra will support different categories of users with different levels of
access.

#### 1.3.1 Administrator

The Administrator manages the overall system and has the highest level of
administrative access.

The Administrator can:

- Manage user accounts
- Assign system roles
- Create and manage buildings
- Create and manage locations
- Assign responsible users to locations
- Manage inventory categories
- Manage suppliers
- Monitor inventory
- View reports and dashboards
- Configure system settings

#### 1.3.2 Principal / School Management

The Principal or authorized school management user primarily uses Inventra for
monitoring and decision-making.

They can:

- View school-wide inventory
- View building-wise inventory
- View location-wise inventory
- View inventory totals
- Monitor inventory conditions
- View inventory movement
- View reports and dashboards
- Monitor inventory verification status

#### 1.3.3 Location Manager

A Location Manager is a staff member responsible for one or more school
locations.

Examples include:

- Librarians responsible for libraries
- Science teachers responsible for laboratories
- IT teachers responsible for IT laboratories
- Class teachers responsible for classrooms
- Store personnel responsible for stores

A Location Manager can:

- View assigned locations
- View inventory within assigned locations
- Add and update authorized inventory
- Conduct physical inventory counts
- Submit inventory adjustments
- Record relevant inventory movements
- Manage assigned assets and items

A Location Manager may be assigned to multiple locations, and a location may
have multiple responsible users.

#### 1.3.4 Staff Member

A Staff Member is a general system user who may receive or use school assets.

Staff Members can:

- View their allocated items or assets
- View allocation information
- View return information
- View relevant personal inventory history

### 1.4 Definitions and Abbreviations

| Term | Definition |
|------|------------|
| Inventra | The bilingual school inventory management system |
| School | The educational institution managed by the system |
| Building | A physical building belonging to the school |
| Location | A specific area within a building, such as a classroom, laboratory, or library |
| Inventory Item | A resource or item recorded within a school location |
| Quantity-Based Item | An item tracked primarily by quantity rather than individually |
| Asset | An individually identifiable inventory item |
| Asset ID | A unique identifier assigned to an individual asset |
| Serial Number | A manufacturer-provided identifier for an asset |
| Location Manager | A user responsible for managing inventory in one or more assigned locations |
| Stock Receipt | A record of inventory received from a supplier |
| Transfer | Movement of inventory from one location to another |
| Allocation | Assignment of an item or asset to a specific person |
| Return | The process of returning an allocated item or asset |
| Adjustment | A change made to recorded inventory based on a physical count or another authorized reason |
| Supplier | An organization or person that provides goods to the school |
| Audit Trail | A historical record of important inventory and system activities |
| Localization | The ability of the system to support multiple languages |

---


## 2. Overall Description

### 2.1 Product Perspective

Inventra is a centralized web-based school inventory management system.

The system is designed to replace or reduce manual inventory management
processes such as paper-based records, spreadsheets, and disconnected
location-level records.

Inventra organizes school inventory using the following hierarchy:

School
  |
  +-- Building
        |
        +-- Location
              |
              +-- Inventory

Examples of locations include:

- Classrooms
- Libraries
- Science laboratories
- IT laboratories
- Offices
- Staff rooms
- Store rooms
- Workshops
- Other school facilities

Each location can have one or more responsible users. A responsible user may
also manage multiple locations.

The system maintains inventory at the location level and automatically
calculates higher-level totals.

For example:

Location inventory
       |
       v
Building total
       |
       v
School-wide total

This approach prevents duplicate manual totals and provides a consolidated
view of school resources.

Inventra supports two primary inventory tracking methods:

1. Quantity-based inventory
2. Individually tracked assets

Quantity-based inventory is intended for items such as chairs, tables, pens,
paper, and other resources that are normally managed by quantity.

Individually tracked assets are intended for items such as computers, laptops,
projectors, printers, and other assets that may require unique identification.

The system also maintains historical records of important inventory activities,
including receiving, transfers, allocations, returns, adjustments, repairs,
and retirement.

### 2.2 Product Functions

Inventra will provide the following major functions:

#### User and Access Management

- User authentication
- User account management
- Role management
- Permission management
- Assignment of users to locations
- Role-based access control

#### School Structure Management

- School profile management
- Building management
- Location management
- Location type management
- Assignment of responsible users

#### Inventory Management

- Inventory item registration
- Inventory categorization
- Quantity management
- Unit management
- Condition tracking
- Inventory search and filtering
- Inventory history

#### Asset Management

- Individual asset registration
- Automatic asset identification
- Serial number recording
- Asset condition tracking
- Asset status tracking
- Asset location tracking
- Asset movement history

#### Stock Management

- Stock receiving
- Stock transfers
- Inventory allocation
- Item and asset returns
- Inventory adjustments
- Physical inventory counting
- Repair status tracking
- Asset retirement

#### Supplier Management

- Supplier registration
- Supplier information management
- Stock receipt management
- Supplier transaction history
- Optional purchase price recording

#### Monitoring and Reporting

- School-wide inventory dashboard
- Building-wise inventory summaries
- Location-wise inventory summaries
- Category-wise reports
- Condition reports
- Asset reports
- Allocation reports
- Supplier reports
- Inventory movement reports
- Inventory verification monitoring
- Visual charts and statistics

#### Language Support

- English interface
- Sinhala interface
- Localization architecture for future languages

### 2.3 User Classes and Characteristics

Inventra will support the following primary user classes.

| User Class | Main Responsibilities |
|------------|------------------------|
| Administrator | Manage users, school structure, inventory configuration, suppliers, and system settings |
| Principal / Management | Monitor school-wide inventory, reports, dashboards, and inventory status |
| Location Manager | Manage inventory within assigned locations and perform physical inventory verification |
| Staff Member | View items and assets allocated to them and related information |

Users will have different permissions according to their roles.

The system shall prevent users from accessing or modifying information for
which they do not have authorization.

A Location Manager may be assigned to multiple locations.

A location may also have multiple responsible users.

### 2.4 Operating Environment

Inventra will be developed as a web-based application.

The expected development and deployment environment will include:

#### Client Environment

Users will access Inventra through a modern web browser.

Supported browsers are expected to include:

- Google Chrome
- Microsoft Edge
- Mozilla Firefox

The interface should be usable on desktop and laptop devices and should
support responsive layouts for smaller screens where practical.

#### Server Environment

The backend will run on a server capable of hosting the Inventra application
and its required services.

The application will use a server-side API to process authentication,
inventory operations, reporting, and other business logic.

#### Database Environment

A database management system will be used to store:

- Users
- Buildings
- Locations
- Inventory items
- Assets
- Suppliers
- Transactions
- Allocations
- Returns
- Adjustments
- Audit records
- Other system data

The final database technology will be defined during the system design phase.

### 2.5 Design Constraints

The following constraints apply to the initial version of Inventra:

1. The system shall support both Sinhala and English.
2. The system shall be designed to allow additional languages in the future.
3. Access to system functions shall be controlled according to user roles and
   permissions.
4. Location Managers shall only manage locations to which they are assigned.
5. Building-level inventory totals shall be calculated from location-level
   inventory.
6. School-wide inventory totals shall be calculated from the relevant
   building/location inventory.
7. Important inventory changes shall be recorded in an audit history.
8. Historical records shall not be unnecessarily deleted when an item or asset
   becomes inactive or retired.
9. The system shall maintain data integrity when inventory is transferred,
   allocated, returned, or adjusted.
10. The application shall be designed so that the backend enforces
    authorization rather than relying only on frontend restrictions.

### 2.6 Assumptions and Dependencies

The following assumptions are made for the initial development of Inventra:

- The school has authorized personnel who will manage inventory.
- Users will have valid accounts created by an authorized administrator.
- Location Managers will be responsible for keeping their assigned inventory
  information accurate.
- Physical inventory counts will be performed by authorized school staff.
- Schools will provide accurate information when registering buildings,
  locations, inventory, assets, and suppliers.
- Users will have access to a suitable device and web browser.
- The system will require a functioning network connection for normal
  web-based operation.
- The final technology stack and database architecture will be confirmed
  during the system design phase.
- Additional features may be introduced in future versions without changing
  the core inventory structure.
---

## 3. System Features and Functional Requirements


### 3.1 Authentication and User Management

The system shall provide secure authentication and role-based access control
to ensure that users can only access functions and data permitted for their
assigned roles.

#### 3.1.1 User Authentication

| ID | Requirement |
|----|-------------|
| AUTH-01 | The system shall allow registered users to log in using valid credentials. |
| AUTH-02 | The system shall reject invalid login credentials. |
| AUTH-03 | The system shall securely store user passwords using appropriate password hashing. |
| AUTH-04 | The system shall provide authenticated access to protected system functions. |
| AUTH-05 | The system shall provide a secure logout mechanism. |

#### 3.1.2 User Account Management

| ID | Requirement |
|----|-------------|
| AUTH-06 | Administrators shall be able to create user accounts. |
| AUTH-07 | Administrators shall be able to view user accounts. |
| AUTH-08 | Administrators shall be able to update user account information. |
| AUTH-09 | Administrators shall be able to activate or deactivate user accounts. |
| AUTH-10 | The system shall prevent deactivated users from accessing protected system functions. |
| AUTH-11 | The system shall maintain relevant user account information. |

#### 3.1.3 User Roles

The system shall support the following initial user roles:

- Administrator
- Principal / School Management
- Location Manager
- Staff Member

| ID | Requirement |
|----|-------------|
| AUTH-12 | The system shall assign a role to each user account. |
| AUTH-13 | Administrators shall be able to assign or change user roles according to their permissions. |
| AUTH-14 | The system shall enforce permissions according to the assigned user role. |
| AUTH-15 | Users shall not be able to perform functions outside their authorized permissions. |

#### 3.1.4 Location Responsibility

The system shall support responsibility-based access for location managers.

| ID | Requirement |
|----|-------------|
| AUTH-16 | Administrators shall be able to assign one or more locations to a Location Manager. |
| AUTH-17 | A Location Manager shall be able to manage multiple assigned locations. |
| AUTH-18 | A location shall be allowed to have multiple responsible users. |
| AUTH-19 | Location Managers shall only be able to manage inventory within their assigned locations. |
| AUTH-20 | The backend shall verify location-level authorization before allowing protected inventory operations. |

#### 3.1.5 Principal / School Management Access

| ID | Requirement |
|----|-------------|
| AUTH-21 | Principal / School Management users shall be able to view school-wide inventory information. |
| AUTH-22 | Principal / School Management users shall be able to view building-wise and location-wise inventory information. |
| AUTH-23 | Principal / School Management users shall be able to access authorized dashboards and reports. |

#### 3.1.6 Staff Member Access

| ID | Requirement |
|----|-------------|
| AUTH-24 | Staff Members shall be able to view items and assets allocated to them. |
| AUTH-25 | Staff Members shall be able to view relevant allocation and return information. |
| AUTH-26 | Staff Members shall not be able to modify inventory unless explicitly authorized. |

#### 3.1.7 Access Control

| ID | Requirement |
|----|-------------|
| AUTH-27 | The system shall enforce role-based access control for protected operations. |
| AUTH-28 | The system shall enforce location-based authorization where applicable. |
| AUTH-29 | Unauthorized requests shall be rejected by the backend. |
| AUTH-30 | The system shall not rely solely on frontend restrictions to protect unauthorized operations. |


### 3.2 School Management

The system shall maintain the basic information of the school using Inventra.

#### 3.2.1 School Information

| ID | Requirement |
|----|-------------|
| SCHOOL-01 | The system shall maintain the school's basic information. |
| SCHOOL-02 | The system shall store the school name. |
| SCHOOL-03 | The system shall store the school's address. |
| SCHOOL-04 | The system shall optionally store the school's telephone number. |
| SCHOOL-05 | The system shall optionally store the school's email address. |
| SCHOOL-06 | The system shall optionally store the school's logo. |
| SCHOOL-07 | Administrators shall be able to view school information. |
| SCHOOL-08 | Administrators shall be able to update school information. |

#### 3.2.2 School Inventory Overview

| ID | Requirement |
|----|-------------|
| SCHOOL-09 | The system shall provide a consolidated view of the school's inventory. |
| SCHOOL-10 | The system shall calculate school-wide inventory totals from the inventory recorded within school locations. |
| SCHOOL-11 | The system shall allow authorized users to view school-wide inventory totals. |
| SCHOOL-12 | School-wide totals shall reflect relevant inventory movements and adjustments. |

### 3.3 Building Management

The system shall allow the school to organize its physical facilities into
buildings.

Examples of buildings may include:

- Main Building
- Science Building
- ICT Building
- Library Building
- Administration Building
- Other school buildings

#### 3.3.1 Building Registration

| ID | Requirement |
|----|-------------|
| BUILD-01 | Administrators shall be able to create building records. |
| BUILD-02 | Each building shall have a unique identifier within the system. |
| BUILD-03 | Each building shall have a name. |
| BUILD-04 | The system shall optionally store a building description. |
| BUILD-05 | The system shall optionally store the building's location or other relevant information. |
| BUILD-06 | Administrators shall be able to view registered buildings. |
| BUILD-07 | Administrators shall be able to update building information. |
| BUILD-08 | Administrators shall be able to deactivate buildings that are no longer in use. |

#### 3.3.2 Building and Location Relationship

| ID | Requirement |
|----|-------------|
| BUILD-09 | A building shall contain one or more locations. |
| BUILD-10 | Each location shall belong to a building. |
| BUILD-11 | The system shall allow authorized users to view the locations belonging to a building. |

#### 3.3.3 Building Inventory Totals

| ID | Requirement |
|----|-------------|
| BUILD-12 | The system shall provide consolidated inventory totals for each building. |
| BUILD-13 | Building inventory totals shall be calculated from the inventory recorded within its locations. |
| BUILD-14 | Building totals shall automatically reflect relevant inventory movements and adjustments. |
| BUILD-15 | The system shall allow authorized users to drill down from a building total to its locations. |

### 3.4 Location Management

The system shall allow school facilities to be divided into manageable
inventory locations.

Examples include:

- Classrooms
- Libraries
- Science laboratories
- IT laboratories
- Offices
- Staff rooms
- Store rooms
- Workshops
- Canteens
- Other facilities

#### 3.4.1 Location Registration

| ID | Requirement |
|----|-------------|
| LOC-01 | Administrators shall be able to create location records. |
| LOC-02 | Each location shall have a unique identifier within the system. |
| LOC-03 | Each location shall have a name. |
| LOC-04 | Each location shall belong to a building. |
| LOC-05 | Each location shall have a location type. |
| LOC-06 | The system shall optionally store a description for each location. |
| LOC-07 | Administrators shall be able to view location information. |
| LOC-08 | Administrators shall be able to update location information. |
| LOC-09 | Administrators shall be able to deactivate locations that are no longer in use. |

#### 3.4.2 Location Types

The system shall support configurable location types.

Initial location types may include:

- Classroom
- Laboratory
- Library
- Office
- Staff Room
- Store Room
- Canteen
- Workshop
- Other

| ID | Requirement |
|----|-------------|
| LOC-10 | The system shall allow authorized administrators to manage location types. |
| LOC-11 | The system shall allow a location to be assigned a location type. |

#### 3.4.3 Responsible Users

| ID | Requirement |
|----|-------------|
| LOC-12 | Administrators shall be able to assign one or more responsible users to a location. |
| LOC-13 | A user shall be allowed to be responsible for multiple locations. |
| LOC-14 | A location shall be allowed to have multiple responsible users. |
| LOC-15 | The system shall display the responsible users assigned to a location. |
| LOC-16 | Administrators shall be able to add or remove responsible users from a location. |

#### 3.4.4 Location Inventory

| ID | Requirement |
|----|-------------|
| LOC-17 | The system shall provide an inventory view for each location. |
| LOC-18 | Authorized Location Managers shall be able to manage inventory within their assigned locations. |
| LOC-19 | Users shall only be able to perform location-level inventory operations for locations they are authorized to manage. |
| LOC-20 | The system shall maintain the inventory history of each location. |
| LOC-21 | The system shall provide the current inventory status of a location. |

### 3.5 Inventory Management

The system shall provide functionality for registering, organizing, monitoring,
and maintaining school inventory at the location level.

Inventory shall be associated with a specific location and shall contribute
automatically to building-level and school-wide inventory totals.

#### 3.5.1 Inventory Categories

The system shall organize inventory items into categories.

Examples include:

- Furniture
- ICT Equipment
- Stationery
- Laboratory Equipment
- Library Resources
- Sports Equipment
- Cleaning Equipment
- Other

| ID | Requirement |
|----|-------------|
| INV-01 | The system shall support inventory categories. |
| INV-02 | Administrators shall be able to create inventory categories. |
| INV-03 | Administrators shall be able to update inventory categories. |
| INV-04 | Administrators shall be able to deactivate inventory categories without removing historical inventory records. |
| INV-05 | Each inventory item shall be associated with an appropriate category. |

#### 3.5.2 Inventory Item Registration

| ID | Requirement |
|----|-------------|
| INV-06 | Authorized users shall be able to register inventory items for their authorized locations. |
| INV-07 | Each inventory record shall be associated with a specific location. |
| INV-08 | Each inventory item shall have a name. |
| INV-09 | The system shall store the inventory category. |
| INV-10 | The system shall support a description for inventory items. |
| INV-11 | The system shall support quantity information for inventory items. |
| INV-12 | The system shall support units of measurement for inventory quantities. |

#### 3.5.3 Quantity-Based Inventory

Quantity-based inventory shall be used for items that are normally managed
according to quantity rather than individually.

Examples include:

- Chairs
- Tables
- Pens
- Pencils
- Paper
- Chalk
- Files

| ID | Requirement |
|----|-------------|
| INV-13 | The system shall support quantity-based inventory items. |
| INV-14 | The system shall maintain the current quantity of each quantity-based inventory item. |
| INV-15 | The system shall support configurable units such as pieces, boxes, packs, and sets. |
| INV-16 | The system shall prevent invalid negative inventory quantities unless an authorized adjustment process explicitly permits the change. |

#### 3.5.4 Inventory Condition

The system shall optionally support condition tracking for physical inventory.

Initial condition values may include:

- Good
- Fair
- Damaged
- Under Repair
- Unusable

| ID | Requirement |
|----|-------------|
| INV-17 | The system shall support condition tracking for applicable inventory items. |
| INV-18 | Authorized users shall be able to update the condition of applicable inventory. |
| INV-19 | The system shall support multiple condition states within a quantity-based inventory record where applicable. |
| INV-20 | Condition changes shall be recorded in the inventory history. |

#### 3.5.5 Inventory Search and Filtering

| ID | Requirement |
|----|-------------|
| INV-21 | Authorized users shall be able to search inventory items. |
| INV-22 | The system shall support filtering inventory by category. |
| INV-23 | The system shall support filtering inventory by building. |
| INV-24 | The system shall support filtering inventory by location. |
| INV-25 | The system shall support filtering inventory by condition where applicable. |
| INV-26 | The system shall support searching individually tracked assets by asset ID or serial number. |

#### 3.5.6 Inventory History

The system shall maintain a historical record of important inventory events.

Inventory events may include:

- Initial registration
- Stock receipt
- Transfer
- Allocation
- Return
- Adjustment
- Condition change
- Repair
- Retirement

| ID | Requirement |
|----|-------------|
| INV-27 | The system shall maintain an inventory history for relevant inventory records. |
| INV-28 | Inventory history shall record the type of activity performed. |
| INV-29 | Inventory history shall record the quantity affected where applicable. |
| INV-30 | Inventory history shall record the user responsible for the activity. |
| INV-31 | Inventory history shall record the date and time of the activity. |
| INV-32 | The system shall preserve historical inventory events. |

#### 3.5.7 Physical Inventory Counting

The system shall support physical verification of inventory.

Authorized users shall be able to compare the quantity recorded in the system
with the quantity physically counted at the location.

| ID | Requirement |
|----|-------------|
| INV-33 | Authorized Location Managers shall be able to conduct physical inventory counts for their assigned locations. |
| INV-34 | The system shall display the currently recorded quantity during a physical count. |
| INV-35 | Users shall be able to enter the physically counted quantity. |
| INV-36 | The system shall calculate the difference between recorded and physically counted quantities. |
| INV-37 | The system shall require an appropriate reason when submitting a stock adjustment. |
| INV-38 | The system shall record the previous quantity, physical quantity, and adjustment difference. |
| INV-39 | Physical count adjustments shall be included in the inventory history. |

#### 3.5.8 Inventory Totals

| ID | Requirement |
|----|-------------|
| INV-40 | The system shall calculate inventory totals for each location. |
| INV-41 | The system shall calculate building-level inventory totals from the relevant locations. |
| INV-42 | The system shall calculate school-wide inventory totals from the relevant locations. |
| INV-43 | Inventory totals shall automatically reflect valid inventory movements and adjustments. |
| INV-44 | The system shall not require users to manually enter building-level or school-wide inventory totals. |

### 3.6 Asset Management

The system shall support individual tracking of assets that require unique
identification and detailed lifecycle information.

Examples of individually tracked assets include:

- Desktop computers
- Laptops
- Projectors
- Printers
- Scanners
- Network equipment
- Laboratory equipment
- Other high-value or individually identifiable equipment

#### 3.6.1 Asset Registration

| ID | Requirement |
|----|-------------|
| ASSET-01 | Authorized users shall be able to register individual assets. |
| ASSET-02 | Each asset shall be assigned a unique Asset ID. |
| ASSET-03 | The Asset ID shall uniquely identify the asset within the school. |
| ASSET-04 | Each asset shall be associated with an inventory item or asset type. |
| ASSET-05 | Each asset shall be associated with a specific location. |
| ASSET-06 | The system shall support recording the asset's serial number where applicable. |
| ASSET-07 | The system shall support recording the manufacturer's name where applicable. |
| ASSET-08 | The system shall support recording the model name or number where applicable. |
| ASSET-09 | The system shall support an asset description. |
| ASSET-10 | The system shall support recording the asset acquisition or received date where available. |

#### 3.6.2 Asset Identification

The system shall provide unique identification for individually tracked assets.

Example:

```text
AST-00001
AST-00002
AST-00003

### 3.7 Stock Receiving

The system shall support recording inventory received by the school from
suppliers or other approved sources.

Stock receiving shall increase the available inventory at the selected
destination location and shall create a historical transaction record.

#### 3.7.1 Stock Receipt Creation

| ID | Requirement |
|----|-------------|
| RECEIVE-01 | Authorized users shall be able to create stock receipt records. |
| RECEIVE-02 | Each stock receipt shall have a unique receipt reference number. |
| RECEIVE-03 | The system shall record the date of receipt. |
| RECEIVE-04 | The system shall record the supplier where applicable. |
| RECEIVE-05 | The system shall record the destination building and location. |
| RECEIVE-06 | The system shall allow one stock receipt to contain multiple inventory items. |
| RECEIVE-07 | The system shall record the quantity received for each quantity-based item. |
| RECEIVE-08 | The system shall support receiving individually tracked assets. |
| RECEIVE-09 | The system shall allow optional recording of purchase price information. |
| RECEIVE-10 | The system shall allow relevant notes to be recorded for a stock receipt. |

#### 3.7.2 Receipt Reference

The system shall generate a unique reference for each stock receipt.

Example:

```text
REC-2026-00001
REC-2026-00002
REC-2026-00003

### 3.8 Inventory Transfers

The system shall support the movement of inventory between authorized school
locations.

Transfers may occur between locations within the same building or between
different buildings.

#### 3.8.1 Transfer Creation

| ID | Requirement |
|----|-------------|
| TRANSFER-01 | Authorized users shall be able to create inventory transfer records. |
| TRANSFER-02 | Each transfer shall have a unique transfer reference number. |
| TRANSFER-03 | The system shall record the source location. |
| TRANSFER-04 | The system shall record the destination location. |
| TRANSFER-05 | The system shall record the inventory item being transferred. |
| TRANSFER-06 | The system shall record the quantity being transferred where applicable. |
| TRANSFER-07 | The system shall record the date of the transfer. |
| TRANSFER-08 | The system shall allow relevant transfer notes to be recorded. |

#### 3.8.2 Transfer Validation

| ID | Requirement |
|----|-------------|
| TRANSFER-09 | The source and destination locations shall be valid active locations. |
| TRANSFER-10 | The source and destination locations shall not be the same. |
| TRANSFER-11 | The transfer quantity shall be greater than zero. |
| TRANSFER-12 | The system shall prevent users from transferring more quantity than is available at the source location. |
| TRANSFER-13 | The system shall verify that the user has permission to perform the transfer. |

#### 3.8.3 Quantity-Based Inventory Transfer

| ID | Requirement |
|----|-------------|
| TRANSFER-14 | A confirmed transfer shall decrease the quantity at the source location. |
| TRANSFER-15 | A confirmed transfer shall increase the quantity at the destination location. |
| TRANSFER-16 | The system shall update both locations as part of the same successful transfer operation. |
| TRANSFER-17 | If a transfer fails, the system shall not partially update the source or destination inventory. |
| TRANSFER-18 | A transfer shall not change the overall school-wide quantity of the transferred item. |

Example:

```text
Before:

Grade 10-A
Chairs = 30

Grade 10-B
Chairs = 20

Transfer:
5 chairs

After:

Grade 10-A
Chairs = 25

Grade 10-B
Chairs = 25

School total:
50 chairs

### 3.9 Item Allocation and Returns

The system shall support allocating eligible inventory items and individually
tracked assets to staff members or other authorized users and recording their
subsequent returns.

Allocation records shall provide accountability by identifying who received
an item or asset, when it was received, and when it was returned.

#### 3.9.1 Allocation Creation

| ID | Requirement |
|----|-------------|
| ALLOC-01 | Authorized users shall be able to create allocation records. |
| ALLOC-02 | An allocation shall identify the item or asset being allocated. |
| ALLOC-03 | An allocation shall identify the recipient. |
| ALLOC-04 | The system shall record the allocation date. |
| ALLOC-05 | The system shall record the location associated with the allocation where applicable. |
| ALLOC-06 | The system shall allow relevant allocation notes to be recorded. |

#### 3.9.2 Asset Allocation

| ID | Requirement |
|----|-------------|
| ALLOC-07 | Authorized users shall be able to allocate eligible individually tracked assets. |
| ALLOC-08 | An asset shall not be simultaneously allocated to multiple users. |
| ALLOC-09 | The system shall update the asset status when a valid allocation is confirmed. |
| ALLOC-10 | The system shall record the allocation in the asset history. |

#### 3.9.3 Quantity-Based Item Allocation

Quantity-based items may also be allocated where individual tracking is not
required.

Examples include:

- Chairs
- Tables
- Stationery
- Other consumable or non-individually tracked resources

| ID | Requirement |
|----|-------------|
| ALLOC-11 | The system shall support allocation of eligible quantity-based inventory. |
| ALLOC-12 | The system shall record the quantity allocated. |
| ALLOC-13 | The system shall prevent allocation of a quantity greater than the available quantity. |
| ALLOC-14 | The system shall update the available quantity after a valid allocation where applicable. |
| ALLOC-15 | Quantity-based allocation activities shall be included in inventory history. |

#### 3.9.4 Allocation Validation

| ID | Requirement |
|----|-------------|
| ALLOC-16 | The system shall verify that the user is authorized to perform the allocation. |
| ALLOC-17 | The system shall verify that the selected item or asset is eligible for allocation. |
| ALLOC-18 | The system shall verify that sufficient quantity is available for quantity-based allocations. |
| ALLOC-19 | The system shall prevent allocation of retired or unavailable assets. |
| ALLOC-20 | Required allocation information shall be validated before confirmation. |

#### 3.9.5 Allocation Confirmation

| ID | Requirement |
|----|-------------|
| ALLOC-21 | Authorized users shall be able to confirm an allocation. |
| ALLOC-22 | Inventory or asset status shall be updated only after a valid allocation is confirmed. |
| ALLOC-23 | The system shall record the user who confirmed the allocation. |
| ALLOC-24 | The system shall record the confirmation date and time. |
| ALLOC-25 | Confirmed allocations shall remain available as historical records. |

#### 3.9.6 Item and Asset Returns

The system shall support the return of previously allocated items and assets.

| ID | Requirement |
|----|-------------|
| RETURN-01 | Authorized users shall be able to record the return of an allocated item or asset. |
| RETURN-02 | The system shall identify the allocation associated with the return. |
| RETURN-03 | The system shall record the return date. |
| RETURN-04 | The system shall record the person returning the item or asset. |
| RETURN-05 | The system shall allow the condition of a returned item or asset to be recorded where applicable. |
| RETURN-06 | The system shall allow return notes to be recorded. |

#### 3.9.7 Asset Return Processing

| ID | Requirement |
|----|-------------|
| RETURN-07 | A returned asset shall no longer be shown as currently allocated to the previous recipient. |
| RETURN-08 | The system shall update the asset status after a valid return. |
| RETURN-09 | The system shall record the return in the asset history. |
| RETURN-10 | The system shall preserve the original allocation record after an asset is returned. |
| RETURN-11 | The system shall allow the returned asset to be allocated again when it becomes eligible. |

Example:

```text
Before return:

AST-00031
Laptop
Allocated to: Mr. Perera
Status: Allocated

After return:

AST-00031
Laptop
Allocated to: None
Status: Available
Returned: 26/08/2026
Condition: Good

### 3.10 Inventory Adjustments

The system shall support controlled inventory adjustments when the recorded
inventory quantity differs from the verified physical quantity or when an
authorized correction is required.

Inventory adjustments shall preserve the original inventory information and
create an auditable record of the change.

#### 3.10.1 Adjustment Creation

| ID | Requirement |
|----|-------------|
| ADJ-01 | Authorized users shall be able to create inventory adjustment records. |
| ADJ-02 | Each adjustment shall have a unique adjustment reference number. |
| ADJ-03 | The system shall identify the affected inventory item. |
| ADJ-04 | The system shall identify the affected location. |
| ADJ-05 | The system shall record the quantity before the adjustment. |
| ADJ-06 | The system shall record the quantity after the adjustment. |
| ADJ-07 | The system shall calculate the adjustment difference. |
| ADJ-08 | The system shall require a reason for an inventory adjustment. |
| ADJ-09 | The system shall record the user responsible for the adjustment. |
| ADJ-10 | The system shall record the date and time of the adjustment. |

#### 3.10.2 Adjustment Reference

The system shall generate a unique reference for each adjustment.

Example:

```text
ADJ-2026-00001
ADJ-2026-00002
ADJ-2026-00003

### 3.11 Supplier Management
### 3.11 Supplier Management

The system shall provide functionality for registering and managing supplier
information and associating suppliers with relevant stock receipt records.

#### 3.11.1 Supplier Registration

| ID | Requirement |
|----|-------------|
| SUP-01 | Authorized users shall be able to register suppliers. |
| SUP-02 | Each supplier shall have a unique supplier identifier. |
| SUP-03 | The system shall store the supplier name. |
| SUP-04 | The system shall optionally store the supplier's address. |
| SUP-05 | The system shall optionally store a telephone number. |
| SUP-06 | The system shall optionally store an email address. |
| SUP-07 | The system shall optionally store a contact person's name. |
| SUP-08 | The system shall allow additional supplier notes to be recorded. |

#### 3.11.2 Supplier Management

| ID | Requirement |
|----|-------------|
| SUP-09 | Authorized users shall be able to view registered suppliers. |
| SUP-10 | Authorized users shall be able to search suppliers. |
| SUP-11 | Authorized users shall be able to update supplier information. |
| SUP-12 | Authorized users shall be able to deactivate suppliers. |
| SUP-13 | Deactivating a supplier shall not remove historical stock receipt records associated with that supplier. |

#### 3.11.3 Supplier and Stock Receipts

| ID | Requirement |
|----|-------------|
| SUP-14 | The system shall allow a stock receipt to be associated with a supplier where applicable. |
| SUP-15 | The system shall maintain the relationship between suppliers and their stock receipts. |
| SUP-16 | Authorized users shall be able to view stock receipts associated with a supplier. |
| SUP-17 | Historical supplier information shall remain available for completed transactions. |

#### 3.11.4 Supplier Transaction History

| ID | Requirement |
|----|-------------|
| SUP-18 | The system shall maintain supplier transaction history. |
| SUP-19 | The system shall allow authorized users to view inventory received from a supplier. |
| SUP-20 | The system shall display relevant receipt references associated with a supplier. |
| SUP-21 | The system shall display receipt dates associated with supplier transactions. |
| SUP-22 | The system shall display relevant items and quantities received from a supplier. |

#### 3.11.5 Supplier Reporting

| ID | Requirement |
|----|-------------|
| SUP-23 | The system shall support supplier-based inventory reports. |
| SUP-24 | Authorized users shall be able to identify inventory received from a selected supplier. |
| SUP-25 | Authorized users shall be able to view supplier transaction history for a selected period where reporting functionality supports date filtering. |

### 3.12 Dashboard and Reporting

The system shall provide dashboards and reports that allow authorized users
to monitor school inventory at location, building, and school-wide levels.

The reporting functionality shall use the inventory records maintained by the
system rather than requiring users to manually calculate totals.

#### 3.12.1 Dashboard Overview

| ID | Requirement |
|----|-------------|
| REPORT-01 | The system shall provide a dashboard for authorized users. |
| REPORT-02 | The dashboard shall display relevant inventory summary information according to the user's permissions. |
| REPORT-03 | The dashboard shall display the total number of active inventory items where applicable. |
| REPORT-04 | The dashboard shall display relevant inventory quantities. |
| REPORT-05 | The dashboard shall display relevant asset counts. |
| REPORT-06 | The dashboard shall display inventory information by building. |
| REPORT-07 | The dashboard shall display inventory information by location. |

#### 3.12.2 School-Wide Inventory Summary

| ID | Requirement |
|----|-------------|
| REPORT-08 | Authorized users shall be able to view school-wide inventory totals. |
| REPORT-09 | The system shall calculate school-wide totals from location-level inventory records. |
| REPORT-10 | The system shall allow inventory totals to be viewed by category. |
| REPORT-11 | The system shall allow inventory totals to be viewed by item where applicable. |
| REPORT-12 | The system shall distinguish active inventory from retired assets where applicable. |

Example:

```text
School Inventory Summary

Furniture
--------------------------------
Chairs              500
Tables              220
Cupboards            45

ICT Equipment
--------------------------------
Computers             95
Laptops               32
Projectors             8

### 3.13 Inventory Verification and Audit Trail

The system shall support periodic physical verification of school inventory
and maintain an audit trail of significant inventory and system activities.

The verification and audit functionality shall improve accountability,
traceability, and confidence in the accuracy of inventory records.

#### 3.13.1 Inventory Verification

| ID | Requirement |
|----|-------------|
| VERIFY-01 | Authorized Location Managers shall be able to initiate inventory verification for their assigned locations. |
| VERIFY-02 | The system shall display the inventory recorded for the selected location during verification. |
| VERIFY-03 | The system shall allow users to record physically verified quantities. |
| VERIFY-04 | The system shall compare recorded quantities with physically verified quantities. |
| VERIFY-05 | The system shall identify discrepancies between recorded and verified quantities. |
| VERIFY-06 | The system shall allow users to provide notes regarding verification results. |
| VERIFY-07 | The system shall record the user responsible for the verification. |
| VERIFY-08 | The system shall record the date and time of verification. |

#### 3.13.2 Verification Status

The system shall support verification statuses such as:

- Not Verified
- In Progress
- Verified
- Discrepancy Found

| ID | Requirement |
|----|-------------|
| VERIFY-09 | The system shall maintain a verification status for applicable inventory records or verification activities. |
| VERIFY-10 | The system shall update verification status based on the verification process. |
| VERIFY-11 | The system shall identify locations where verification has not been completed. |
| VERIFY-12 | The system shall identify locations where discrepancies were found. |

#### 3.13.3 Verification History

| ID | Requirement |
|----|-------------|
| VERIFY-13 | The system shall maintain historical verification records. |
| VERIFY-14 | Authorized users shall be able to view previous verification records. |
| VERIFY-15 | Verification history shall include the location that was verified. |
| VERIFY-16 | Verification history shall include the responsible user. |
| VERIFY-17 | Verification history shall include the verification date and time. |
| VERIFY-18 | Verification history shall include relevant discrepancy information. |

#### 3.13.4 Audit Trail

The system shall maintain an audit trail for significant system activities.

Auditable activities may include:

- User creation and modification
- Role changes
- Location changes
- Inventory registration
- Stock receiving
- Inventory transfers
- Allocations
- Returns
- Inventory adjustments
- Asset condition changes
- Asset status changes
- Asset retirement
- Supplier changes
- Verification activities

| ID | Requirement |
|----|-------------|
| AUDIT-01 | The system shall maintain an audit record for significant inventory and system activities. |
| AUDIT-02 | Each audit record shall identify the activity performed. |
| AUDIT-03 | Each audit record shall identify the user who performed the activity. |
| AUDIT-04 | Each audit record shall include the date and time of the activity. |
| AUDIT-05 | The system shall record the affected entity where applicable. |
| AUDIT-06 | The system shall record relevant previous values where applicable. |
| AUDIT-07 | The system shall record relevant new values where applicable. |
| AUDIT-08 | The system shall preserve audit records after the related inventory or system data changes. |

#### 3.13.5 Audit Trail Access

| ID | Requirement |
|----|-------------|
| AUDIT-09 | Only authorized users shall be able to view audit records. |
| AUDIT-10 | The system shall apply role-based permissions to audit trail access. |
| AUDIT-11 | Authorized users shall be able to search audit records. |
| AUDIT-12 | Authorized users shall be able to filter audit records by user where permitted. |
| AUDIT-13 | Authorized users shall be able to filter audit records by activity type. |
| AUDIT-14 | Authorized users shall be able to filter audit records by date range. |
| AUDIT-15 | Authorized users shall be able to identify the affected inventory, asset, or location where applicable. |

#### 3.13.6 Audit Integrity

| ID | Requirement |
|----|-------------|
| AUDIT-16 | Regular users shall not be able to modify audit records through normal system functions. |
| AUDIT-17 | The system shall preserve the chronological order of audit events. |
| AUDIT-18 | Audit records shall remain associated with the user account that performed the activity. |
| AUDIT-19 | Deactivation of a user account shall not remove that user's historical audit records. |

### 3.14 Bilingual and Localization Support

Inventra shall provide a bilingual user interface supporting Sinhala and
English in the initial release.

The system shall use a localization architecture that allows additional
languages to be introduced in future releases without requiring major changes
to the application's core business logic.

#### 3.14.1 Supported Languages

| ID | Requirement |
|----|-------------|
| LANG-01 | The system shall support English as an interface language. |
| LANG-02 | The system shall support Sinhala as an interface language. |
| LANG-03 | The system shall allow the user to select the preferred interface language. |
| LANG-04 | The system shall display supported interface text in the selected language. |
| LANG-05 | The system shall provide a consistent language experience across supported system interfaces. |

#### 3.14.2 Language Switching

| ID | Requirement |
|----|-------------|
| LANG-06 | Users shall be able to switch between Sinhala and English. |
| LANG-07 | Language switching shall not require users to create a separate account. |
| LANG-08 | The system shall apply the selected language to supported interface elements. |
| LANG-09 | The system shall preserve the user's selected language where the application supports user preference persistence. |

#### 3.14.3 Localization Architecture

| ID | Requirement |
|----|-------------|
| LANG-10 | User interface text shall be separated from application business logic. |
| LANG-11 | The system shall use language resources or translation files for supported languages. |
| LANG-12 | The system shall avoid hard-coding language-specific interface text throughout application logic. |
| LANG-13 | The localization architecture shall support adding additional languages in future releases. |
| LANG-14 | Adding a new language should primarily require adding or updating language resources rather than rewriting core business logic. |
| LANG-15 | The system shall support translation of navigation labels, buttons, messages, validation messages, and other applicable interface text. |

#### 3.14.4 Data and Language Independence

| ID | Requirement |
|----|-------------|
| LANG-16 | Inventory quantities and transactional data shall remain independent of the selected interface language. |
| LANG-17 | Changing the interface language shall not change stored inventory quantities or transaction records. |
| LANG-18 | System identifiers such as Asset IDs, receipt references, and adjustment references shall remain language-independent. |
| LANG-19 | The system shall maintain consistent relationships between data records regardless of the selected interface language. |

#### 3.14.5 Translation Quality

| ID | Requirement |
|----|-------------|
| LANG-20 | Sinhala translations shall be understandable and appropriate for school inventory management terminology. |
| LANG-21 | English and Sinhala versions of the interface shall represent the same underlying functionality. |
| LANG-22 | Validation and system messages shall be available in supported languages where applicable. |
| LANG-23 | Missing translation resources shall not prevent the core application from functioning. |

### 3.15 Notifications and Alerts

The system shall provide notifications and alerts for important inventory
events that require the attention of authorized users.

Notifications shall be generated according to configured system rules and
user permissions.

#### 3.15.1 Low Stock Alerts

The system shall support configurable minimum stock levels for applicable
quantity-based inventory items.

| ID | Requirement |
|----|-------------|
| ALERT-01 | The system shall support a minimum stock level for applicable inventory items. |
| ALERT-02 | Authorized users shall be able to define or update minimum stock levels according to their permissions. |
| ALERT-03 | The system shall identify inventory items whose available quantity reaches or falls below the configured minimum level. |
| ALERT-04 | The system shall generate a low-stock alert for applicable inventory items. |
| ALERT-05 | Low-stock alerts shall identify the affected item and location. |

#### 3.15.2 Inventory Discrepancy Alerts

| ID | Requirement |
|----|-------------|
| ALERT-06 | The system shall identify inventory discrepancies resulting from physical verification. |
| ALERT-07 | The system shall notify authorized users when a relevant discrepancy is identified. |
| ALERT-08 | Discrepancy alerts shall identify the affected location and inventory item. |
| ALERT-09 | The system shall allow authorized users to review the related verification or adjustment information. |

#### 3.15.3 Asset Alerts

| ID | Requirement |
|----|-------------|
| ALERT-10 | The system shall identify assets requiring attention based on their status or condition. |
| ALERT-11 | The system shall support alerts for assets marked as damaged, under repair, lost, or otherwise requiring attention. |
| ALERT-12 | Asset alerts shall identify the relevant asset and current location where applicable. |

#### 3.15.4 Verification Alerts

| ID | Requirement |
|----|-------------|
| ALERT-13 | The system shall identify locations where required inventory verification has not been completed. |
| ALERT-14 | The system shall provide relevant verification reminders to authorized users. |
| ALERT-15 | The system shall allow authorized users to view locations requiring verification. |

#### 3.15.5 Notification Display

| ID | Requirement |
|----|-------------|
| ALERT-16 | The system shall provide an in-application notification or alert area for supported alerts. |
| ALERT-17 | Users shall only receive alerts relevant to their authorized responsibilities. |
| ALERT-18 | The system shall distinguish unread and previously viewed notifications where applicable. |
| ALERT-19 | The system shall allow users to view relevant notification details. |
| ALERT-20 | The system shall prevent unauthorized users from viewing restricted notification information. |

#### 3.15.6 Notification History

| ID | Requirement |
|----|-------------|
| ALERT-21 | The system shall maintain notification history where required for audit or operational purposes. |
| ALERT-22 | Authorized users shall be able to view relevant previous notifications. |
| ALERT-23 | Notification records shall include the notification type and relevant date/time information. |

### 3.16 Data Import and Export

The system shall support controlled import and export of inventory-related
data to facilitate migration, reporting, and interoperability with other
systems.

#### 3.16.1 Data Import

| ID | Requirement |
|----|-------------|
| IMPORT-01 | Authorized users shall be able to import supported inventory data files. |
| IMPORT-02 | The system shall support CSV import for applicable inventory data. |
| IMPORT-03 | The system shall validate imported data before storing it. |
| IMPORT-04 | The system shall identify invalid or incomplete records during import validation. |
| IMPORT-05 | The system shall provide meaningful validation messages for invalid import records. |
| IMPORT-06 | The system shall not store invalid records as valid inventory data. |
| IMPORT-07 | The system shall prevent unauthorized users from importing inventory data. |

#### 3.16.2 Import Data Validation

| ID | Requirement |
|----|-------------|
| IMPORT-08 | Required fields shall be validated during import. |
| IMPORT-09 | Imported quantities shall be validated as valid numeric values where applicable. |
| IMPORT-10 | Imported building references shall correspond to valid buildings where applicable. |
| IMPORT-11 | Imported location references shall correspond to valid locations where applicable. |
| IMPORT-12 | Imported category references shall correspond to valid categories where applicable. |
| IMPORT-13 | Individually tracked assets shall be validated for unique Asset IDs where applicable. |
| IMPORT-14 | The system shall provide an import summary after validation and processing. |

Example:

```text
Import Summary

Total records:       250
Successfully added:  238
Rejected:             12

Reasons:
- Missing location: 5
- Invalid quantity: 4
- Duplicate Asset ID: 3

### 3.17 System Administration

The system shall provide authorized administrators with functionality for
managing users, roles, organizational structures, reference data, and
applicable system configuration.

#### 3.17.1 User Management

| ID | Requirement |
|----|-------------|
| ADMIN-01 | Authorized administrators shall be able to create user accounts. |
| ADMIN-02 | Authorized administrators shall be able to view user accounts. |
| ADMIN-03 | Authorized administrators shall be able to update user information. |
| ADMIN-04 | Authorized administrators shall be able to deactivate user accounts. |
| ADMIN-05 | The system shall prevent unauthorized users from managing user accounts. |
| ADMIN-06 | Deactivating a user account shall not remove the user's historical transactions or audit records. |

#### 3.17.2 Role Management

| ID | Requirement |
|----|-------------|
| ADMIN-07 | Authorized administrators shall be able to assign roles to users. |
| ADMIN-08 | The system shall enforce role-based permissions. |
| ADMIN-09 | The system shall prevent users from performing functions outside their assigned permissions. |
| ADMIN-10 | Changes to user roles shall be recorded in the audit trail. |

The initial system shall support the following roles:

- System Administrator
- School Administrator
- Building Manager
- Location Manager
- Viewer

Additional roles may be introduced in future versions.

#### 3.17.3 Building Management

| ID | Requirement |
|----|-------------|
| ADMIN-11 | Authorized administrators shall be able to create buildings. |
| ADMIN-12 | Authorized administrators shall be able to update building information. |
| ADMIN-13 | Authorized administrators shall be able to view buildings. |
| ADMIN-14 | Authorized administrators shall be able to deactivate buildings where permitted. |
| ADMIN-15 | The system shall prevent invalid building relationships. |
| ADMIN-16 | Deactivated buildings shall retain relevant historical inventory information. |

#### 3.17.4 Location Management

| ID | Requirement |
|----|-------------|
| ADMIN-17 | Authorized administrators shall be able to create locations. |
| ADMIN-18 | Authorized administrators shall be able to assign locations to buildings. |
| ADMIN-19 | Authorized administrators shall be able to update location information. |
| ADMIN-20 | Authorized administrators shall be able to deactivate locations where permitted. |
| ADMIN-21 | The system shall maintain the relationship between locations and their buildings. |
| ADMIN-22 | Deactivated locations shall retain relevant historical inventory information. |

#### 3.17.5 Category Management

| ID | Requirement |
|----|-------------|
| ADMIN-23 | Authorized administrators shall be able to create inventory categories. |
| ADMIN-24 | Authorized administrators shall be able to update inventory categories. |
| ADMIN-25 | Authorized administrators shall be able to deactivate categories where permitted. |
| ADMIN-26 | The system shall prevent unauthorized users from modifying category information. |
| ADMIN-27 | Deactivated categories shall not remove historical inventory records associated with them. |

Examples of categories include:

- Furniture
- ICT Equipment
- Laboratory Equipment
- Library Resources
- Stationery
- Sports Equipment
- Electrical Equipment
- Other

#### 3.17.6 Item Type Management

| ID | Requirement |
|----|-------------|
| ADMIN-28 | Authorized administrators shall be able to create inventory item types. |
| ADMIN-29 | Authorized administrators shall be able to update item type information. |
| ADMIN-30 | Authorized administrators shall be able to deactivate item types where permitted. |
| ADMIN-31 | Item types shall be associated with appropriate inventory categories. |

#### 3.17.7 Reference Data Management

The system shall support controlled management of reference information
required by inventory processes.

| ID | Requirement |
|----|-------------|
| ADMIN-32 | Authorized administrators shall be able to manage applicable inventory reference data. |
| ADMIN-33 | Reference data changes shall be subject to appropriate permissions. |
| ADMIN-34 | Changes to important reference data shall be recorded in the audit trail. |
| ADMIN-35 | Historical transactions shall remain understandable after reference data changes. |

#### 3.17.8 System Configuration

| ID | Requirement |
|----|-------------|
| ADMIN-36 | Authorized administrators shall be able to manage applicable system configuration settings. |
| ADMIN-37 | The system shall restrict configuration changes to authorized users. |
| ADMIN-38 | Configuration changes affecting inventory operations shall be recorded in the audit trail where applicable. |
| ADMIN-39 | The system shall provide sensible default configuration values. |

#### 3.17.9 Administrative Dashboard

| ID | Requirement |
|----|-------------|
| ADMIN-40 | Authorized administrators shall have access to administrative functions through an appropriate interface. |
| ADMIN-41 | The administrative interface shall provide access according to the administrator's permissions. |
| ADMIN-42 | The administrative interface shall provide relevant summaries of system activity where applicable. |
---


## 4. Non-Functional Requirements

Non-functional requirements define the quality, security, performance,
reliability, usability, maintainability, and other operational characteristics
of Inventra.

### 4.1 Security

The system shall protect inventory information, user accounts, and
administrative functions from unauthorized access or modification.

| ID | Requirement |
|----|-------------|
| SEC-01 | The system shall require authentication for protected system functions. |
| SEC-02 | The system shall enforce role-based access control. |
| SEC-03 | Users shall only be able to access functions and information permitted by their assigned roles. |
| SEC-04 | User passwords shall not be stored in plain text. |
| SEC-05 | The system shall use secure password hashing for stored passwords. |
| SEC-06 | The system shall validate and sanitize relevant user input. |
| SEC-07 | The system shall protect against common web application security vulnerabilities. |
| SEC-08 | The system shall protect sensitive information during transmission using appropriate security mechanisms. |
| SEC-09 | Administrative functions shall be restricted to authorized users. |
| SEC-10 | Audit records shall not be editable through normal user functions. |
| SEC-11 | The system shall automatically terminate or expire inactive authenticated sessions according to configured security policies where applicable. |
| SEC-12 | The system shall record relevant security-sensitive activities in the audit trail. |

### 4.2 Performance

The system shall provide acceptable response times during normal school
inventory operations.

| ID | Requirement |
|----|-------------|
| PERF-01 | Normal user interface operations should respond within 3 seconds under normal system load. |
| PERF-02 | Standard inventory searches should return results within 3 seconds under normal system load. |
| PERF-03 | Standard dashboard requests should return within 5 seconds under normal system load. |
| PERF-04 | The system shall avoid unnecessary repeated database operations for common requests. |
| PERF-05 | Large reports and exports shall be processed without unnecessarily blocking other normal system operations. |

### 4.3 Usability

| ID | Requirement |
|----|-------------|
| USE-01 | The system shall provide a clear and consistent user interface. |
| USE-02 | Common inventory operations shall require a reasonable number of user steps. |
| USE-03 | Forms shall clearly identify required fields. |
| USE-04 | Validation errors shall provide understandable messages. |
| USE-05 | Destructive or significant operations shall require appropriate confirmation. |
| USE-06 | The interface shall use terminology appropriate for school inventory management. |
| USE-07 | Users shall be able to navigate between buildings, locations, and inventory records logically. |
| USE-08 | The system shall provide consistent navigation across supported modules. |
| USE-09 | The interface shall support both Sinhala and English. |

### 4.4 Reliability

| ID | Requirement |
|----|-------------|
| REL-01 | The system shall maintain data consistency during inventory transactions. |
| REL-02 | Inventory transfers shall not result in partial updates. |
| REL-03 | Inventory adjustments shall not result in partial updates. |
| REL-04 | Failed transactions shall not leave inventory records in an inconsistent state. |
| REL-05 | The system shall validate data before committing important inventory changes. |
| REL-06 | The system shall handle expected application errors without terminating the entire application. |
| REL-07 | The system shall provide meaningful error information to authorized users without exposing sensitive technical information. |

### 4.5 Availability

| ID | Requirement |
|----|-------------|
| AVAIL-01 | The system should be available during normal school administrative working hours. |
| AVAIL-02 | Planned maintenance should be performed with minimal disruption to users. |
| AVAIL-03 | The system shall provide appropriate error handling when dependent services are unavailable. |
| AVAIL-04 | Database connectivity failures shall be detected and handled appropriately. |

### 4.6 Maintainability

| ID | Requirement |
|----|-------------|
| MAIN-01 | The system shall use a modular architecture. |
| MAIN-02 | Business logic shall be separated from presentation and data-access concerns where applicable. |
| MAIN-03 | The codebase shall follow consistent coding conventions. |
| MAIN-04 | Configuration values shall be separated from application source code where appropriate. |
| MAIN-05 | The system shall use meaningful names for variables, functions, modules, and database entities. |
| MAIN-06 | Important application logic shall be documented through appropriate technical documentation and code comments where necessary. |
| MAIN-07 | The system shall be designed so that individual modules can be modified with minimal impact on unrelated modules. |
| MAIN-08 | The system shall support automated testing of important business logic where practical. |

### 4.7 Scalability

| ID | Requirement |
|----|-------------|
| SCALE-01 | The system shall support the inventory requirements of a typical school without requiring structural changes to the data model. |
| SCALE-02 | The system shall support increasing numbers of buildings, locations, users, inventory items, and transactions. |
| SCALE-03 | The architecture should allow future expansion to support multiple schools where required. |
| SCALE-04 | Adding additional inventory categories or item types shall not require major changes to the application architecture. |
| SCALE-05 | Adding additional languages shall not require rewriting core business logic. |

### 4.8 Compatibility

| ID | Requirement |
|----|-------------|
| COMP-01 | The web application shall support modern web browsers. |
| COMP-02 | The system shall provide consistent core functionality across supported browsers. |
| COMP-03 | The system shall support common desktop screen resolutions used by school administrative staff. |
| COMP-04 | The system should provide a usable interface on tablet-sized screens where practical. |

### 4.9 Accessibility

| ID | Requirement |
|----|-------------|
| ACCESS-01 | The system shall use readable text and appropriate visual hierarchy. |
| ACCESS-02 | Important information shall not rely solely on color to communicate meaning. |
| ACCESS-03 | Form controls shall have clear labels. |
| ACCESS-04 | Interactive elements shall have understandable names or labels. |
| ACCESS-05 | Error messages shall clearly identify the affected field or operation where applicable. |

### 4.10 Localization

| ID | Requirement |
|----|-------------|
| LOC-01 | The initial release shall support Sinhala and English. |
| LOC-02 | User interface text shall be maintained through localization resources where applicable. |
| LOC-03 | The system shall support adding additional languages in future releases. |
| LOC-04 | Language changes shall not alter inventory quantities or transaction data. |
| LOC-05 | The system shall support Unicode characters required for Sinhala and English text. |
| LOC-06 | Dates, numbers, and other localized display elements shall be presented consistently with the selected language or configured system conventions where applicable. |

### 4.11 Data Integrity

| ID | Requirement |
|----|-------------|
| DATA-01 | Inventory quantities shall remain consistent across location, building, and school-level views. |
| DATA-02 | The system shall prevent invalid negative inventory quantities where not permitted. |
| DATA-03 | Inventory transactions shall preserve required historical information. |
| DATA-04 | Unique identifiers shall not be duplicated. |
| DATA-05 | Relationships between buildings, locations, items, and transactions shall be validated. |
| DATA-06 | The system shall maintain transactional consistency when inventory is transferred, allocated, returned, or adjusted. |
| DATA-07 | The system shall prevent unauthorized direct modification of protected inventory records through normal application functions. |

### 4.12 Backup and Recovery

| ID | Requirement |
|----|-------------|
| BACKUP-01 | The system database shall support regular backups. |
| BACKUP-02 | Backup procedures shall be documented. |
| BACKUP-03 | Backups shall be stored separately from the primary application data where practical. |
| BACKUP-04 | The system shall support restoration of inventory data from a valid backup. |
| BACKUP-05 | Backup and restoration procedures shall be tested periodically where applicable. |
| BACKUP-06 | Backup access shall be restricted to authorized personnel. |

### 4.13 Auditability

| ID | Requirement |
|----|-------------|
| AUDIT-NFR-01 | Important inventory operations shall be traceable to the user who performed them. |
| AUDIT-NFR-02 | Important inventory operations shall include relevant date and time information. |
| AUDIT-NFR-03 | Historical inventory activities shall remain available for authorized review. |
| AUDIT-NFR-04 | The audit trail shall support investigation of inventory discrepancies. |

---
## 5. System Constraints

The following constraints define the technical, operational, and environmental
conditions under which Inventra is expected to operate.

### 5.1 Technical Constraints

| ID | Constraint |
|----|------------|
| CONST-01 | Inventra shall be developed as a web-based application. |
| CONST-02 | The system shall use a client-server architecture. |
| CONST-03 | The application shall use a relational database for structured inventory and transaction data. |
| CONST-04 | The system shall use technologies that are actively maintained and suitable for web application development. |
| CONST-05 | The system shall provide an API layer between the frontend and backend where applicable. |
| CONST-06 | Application configuration shall be separated from source code where appropriate. |

### 5.2 Deployment Constraints

| ID | Constraint |
|----|------------|
| CONST-07 | The system shall be deployable on a server accessible to authorized school users. |
| CONST-08 | The application shall support deployment in an environment suitable for the school's available infrastructure. |
| CONST-09 | The database shall be accessible to the backend application through a secure connection. |
| CONST-10 | Production credentials and secrets shall not be stored directly in the source code repository. |

### 5.3 Network Constraints

| ID | Constraint |
|----|------------|
| CONST-11 | The web application requires network connectivity between the user's device and the application server. |
| CONST-12 | Inventory operations requiring server-side data access shall require connectivity to the backend and database. |
| CONST-13 | The system shall handle temporary network or server failures gracefully. |

### 5.4 Browser Constraints

| ID | Constraint |
|----|------------|
| CONST-14 | Users shall access Inventra through a supported modern web browser. |
| CONST-15 | JavaScript shall be enabled in the user's browser. |
| CONST-16 | Browser compatibility shall be considered during frontend development and testing. |

### 5.5 School Environment Constraints

| ID | Constraint |
|----|------------|
| CONST-17 | The system shall support the hierarchical structure of school inventory management. |
| CONST-18 | Inventory shall be organized by building and location. |
| CONST-19 | Different school locations may have different responsible users. |
| CONST-20 | The system shall support locations such as classrooms, laboratories, libraries, offices, and other school facilities. |
| CONST-21 | The system shall support both quantity-based inventory and individually tracked assets. |
| CONST-22 | The system shall support school-wide inventory totals derived from location-level data. |

### 5.6 Language Constraints

| ID | Constraint |
|----|------------|
| CONST-23 | The initial release shall support Sinhala and English. |
| CONST-24 | The localization architecture shall allow additional languages to be introduced later. |
| CONST-25 | Unicode-compatible technologies shall be used to support Sinhala text correctly. |

### 5.7 Security Constraints

| ID | Constraint |
|----|------------|
| CONST-26 | User authentication shall be required for protected operations. |
| CONST-27 | Access to inventory data shall be controlled according to user roles and permissions. |
| CONST-28 | Database credentials and application



---
## 6. Assumptions and Dependencies

This section identifies assumptions made during the design of Inventra and
external or internal dependencies that may affect the system.

### 6.1 Assumptions

| ID | Assumption |
|----|------------|
| ASSUMP-01 | The school will provide authorized personnel to manage inventory records. |
| ASSUMP-02 | Each school inventory location will have an identifiable responsible person or role where required. |
| ASSUMP-03 | Users will have access to a supported web browser. |
| ASSUMP-04 | Users will have sufficient network connectivity to access the application. |
| ASSUMP-05 | Authorized users will provide accurate inventory information. |
| ASSUMP-06 | Physical inventory verification will be performed by responsible school personnel. |
| ASSUMP-07 | School buildings and inventory locations will be defined before relevant inventory is registered. |
| ASSUMP-08 | Users will be assigned appropriate roles and permissions by an authorized administrator. |
| ASSUMP-09 | The school will establish appropriate procedures for handling damaged, lost, retired, or otherwise unavailable inventory. |
| ASSUMP-10 | The school will determine appropriate inventory categories and item types for its operational requirements. |
| ASSUMP-11 | The school will provide or approve the terminology required for Sinhala and English interfaces. |
| ASSUMP-12 | The school will define appropriate minimum stock levels where low-stock alerts are required. |

### 6.2 Dependencies

| ID | Dependency |
|----|------------|
| DEP-01 | Inventra depends on a supported web browser for user access. |
| DEP-02 | Inventra depends on a backend application service for server-side processing. |
| DEP-03 | Inventra depends on a database service for persistent data storage. |
| DEP-04 | Inventra depends on network connectivity for communication between clients and the application server. |
| DEP-05 | Authentication and authorization functionality depends on the configured user and role management system. |
| DEP-06 | Report generation depends on the availability and integrity of the underlying inventory data. |
| DEP-07 | Data import functionality depends on the availability of correctly formatted supported input files. |
| DEP-08 | Backup and recovery depend on the configured database backup infrastructure and procedures. |
| DEP-09 | Bilingual functionality depends on the availability and maintenance of the required localization resources. |
| DEP-10 | Production deployment depends on the availability of an appropriate hosting or server environment. |

### 6.3 External Services

The initial version of Inventra shall minimize dependency on external services
where they are not essential to core inventory management.

Potential external services may include:

- Hosting infrastructure
- Cloud database services
- Email services
- Authentication services
- File



---

## 7. System Constraints

---

## 8. Future Enhancements

---

## 9. Requirements Traceability

---

## 10. Conclusion