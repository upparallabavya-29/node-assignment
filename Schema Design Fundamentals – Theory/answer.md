Schema Design in Relational Databases
1. What is Schema Design and What a Database Schema Represents

Schema design is the process of planning and defining the structure of a relational database before storing any data. It describes how data is organized, how tables are created, and how different pieces of data relate to each other.

A database schema represents the blueprint of the database. It includes:
-Tables
-Columns and their data types
-Primary keys
-Foreign keys
-Constraints (NOT NULL, UNIQUE, DEFAULT, etc.)
-Relationships between tables
In simple terms, the schema defines what data can be stored and how it is connected, but not the actual data itself.

2. Why Schema Design Is Required Before Writing Backend Code

Schema design should be done before backend development because the backend logic depends heavily on how data is stored.

Reasons:
-Backend APIs perform CRUD operations on database tables
-Poor schema design leads to complex queries and bugs
-A well-designed schema ensures predictable and reliable data access
-It avoids frequent database changes after deployment

Without schema design, backend code becomes unstable and difficult to maintain.

3. Impact of Poor Schema Design on Consistency, Maintenance, and Scalability

A poorly designed schema can cause serious problems:

Data Consistency:
-Duplicate or conflicting data may exist
-Updates in one place may not reflect elsewhere
Maintenance:
-Complex joins and unclear relationships
-Difficult to modify or debug database issues
Scalability
-Performance issues with large datasets
-Hard to add new features or tables

Good schema design ensures clean data, simpler queries, and future growth.

4. Validations in Schema Design and Why Databases Enforce Them

Validations are rules enforced at the database level to maintain data integrity.

Common validations:

NOT NULL – prevents missing required values

UNIQUE – avoids duplicate values (e.g., email)

DEFAULT – assigns a default value if none is provided

PRIMARY KEY – uniquely identifies each row

Databases enforce validations to ensure:

Invalid data is never stored

Data remains reliable even if backend validation fails

Business rules are consistently followed

5. Difference Between a Database Schema and a Database Table
Database Schema	Database Table
Overall structure of the database	A single entity inside the schema
Logical design	Physical storage
Includes multiple tables and rules	Contains rows and columns

Example:

Schema: ecommerce

Tables: users, orders, products

6. Why a Table Should Represent Only One Entity

Each table should represent only one real-world entity to avoid confusion and redundancy.

Example:
❌ users_orders table (mixes users and orders)
✅ Separate users and orders tables

Benefits:

Clear structure

Easier updates

Proper relationships using foreign keys

Follows normalization principles

7. Why Redundant or Derived Data Should Be Avoided

Redundant data means storing the same information multiple times.

Problems:

Data inconsistency

Increased storage usage

Update anomalies

Example:
Instead of storing total_price in orders,
calculate it using quantity × price.

Derived data should be calculated when needed, not stored permanently.

8. Importance of Choosing Correct Data Types

Choosing the right data types is critical for:

Performance

Accuracy

Storage efficiency

Examples:

INT for numbers

VARCHAR for text

BOOLEAN for true/false

DATE or TIMESTAMP for time-related data

-Wrong data types can lead to:
-Incorrect data
-Slower queries
-Wasted storage