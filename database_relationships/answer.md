# Database Relationships in an E-Commerce Application

## 1. Definition of a Database Relationship

A database relationship is a logical connection between two or more tables in a database.  
It defines how data in one table is related to data in another table using keys.

Two important keys are used:

- **Primary Key (PK):**  
  A unique identifier for each record in a table.

- **Foreign Key (FK):**  
  A field in one table that refers to the primary key of another table.

Database relationships help to:
- Maintain data integrity  
- Avoid data duplication  
- Organize data efficiently  
- Enable meaningful data retrieval  

In an e-commerce system, relationships are used to connect customers, orders, products, payments, and categories.

---

## 2. Types of Database Relationships

There are three main types of database relationships:

1. One-to-One (1:1)  
2. One-to-Many (1:N)  
3. Many-to-Many (M:N)  

---

## 3. Clear E-Commerce Examples for Each Type

---

### A) One-to-One Relationship (1:1)

**Definition:**  
Each record in Table A is related to exactly one record in Table B, and vice versa.

**E-Commerce Example:** User ↔ UserProfile  

In an e-commerce application:
- Each **User** has exactly **one UserProfile**  
- Each **UserProfile** belongs to only **one User**

**Tables:**

**User**
- user_id (PK)  
- name  
- email  

**UserProfile**
- profile_id (PK)  
- user_id (FK)  
- address  
- phone  

**Explanation:**  
The User table stores basic user details.  
The UserProfile table stores additional information such as address and phone number.  
The user_id in UserProfile is a foreign key that links to User.

---

### B) One-to-Many Relationship (1:N)

**Definition:**  
One record in Table A can be related to many records in Table B.

**E-Commerce Example:** Customer → Orders  

In an e-commerce application:
- One **Customer** can place **many Orders**  
- Each **Order** belongs to only **one Customer**

**Tables:**

**Customer**
- customer_id (PK)  
- name  
- email  

**Order**
- order_id (PK)  
- order_date  
- total_amount  
- customer_id (FK)  

**Explanation:**  
A customer may place multiple orders over time.  
The customer_id in the Order table is a foreign key that links each order to a single customer.

---

### C) Many-to-Many Relationship (M:N)

**Definition:**  
Many records in Table A can be related to many records in Table B.  
This relationship requires a **junction (bridge) table**.

**E-Commerce Example:** Orders ↔ Products  

In an e-commerce application:
- An **Order** can contain **many Products**  
- A **Product** can appear in **many Orders**

**Tables:**

**Product**
- product_id (PK)  
- name  
- price  

**Order**
- order_id (PK)  
- order_date  

**OrderProduct** (Junction Table)
- order_id (FK)  
- product_id (FK)  
- quantity  

**Explanation:**  
The OrderProduct table connects orders and products.  
Each row represents one product included in one order, along with its quantity.

---

## 4. Summary Table

| Relationship Type | Description                 | E-Commerce Example       |
|------------------|-----------------------------|--------------------------|
| One-to-One (1:1) | One record ↔ One record     | User ↔ UserProfile      |
| One-to-Many (1:N)| One record ↔ Many records   | Customer → Orders       |
| Many-to-Many (M:N)| Many records ↔ Many records | Orders ↔ Products       |

---

## 5. Conclusion

Database relationships are essential for designing a well-structured e-commerce database.  
They ensure:

- Data consistency  
- Reduced redundancy  
- Proper organization  
- Accurate data retrieval  


