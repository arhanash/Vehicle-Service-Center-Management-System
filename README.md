# 🚗 Vehicle Service Center Management System

A full-stack web application for managing vehicle service center operations — from customer registration and vehicle tracking to service requests, mechanic assignments, invoicing, and payments.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Database Schema](#database-schema)
- [API Reference](#api-reference)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Usage Guide](#usage-guide)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

The **Vehicle Service Center Management System** is a comprehensive DBMS-backed web application designed to digitize and streamline the day-to-day operations of an automotive service center. It provides a clean, modern dashboard interface for managing all aspects of the service workflow — from the moment a customer walks in, through vehicle servicing, to final payment and feedback collection.

---

## ✨ Features

| Module | Capabilities |
|---|---|
| **Customer Management** | Register customers, store contact details, track registration dates |
| **Vehicle Management** | Track vehicles by number, model, year, type, and owner |
| **Vehicle Types** | Categorize vehicles by fuel type, engine capacity, etc. |
| **Service Catalog** | Define services with cost, estimated time, and category |
| **Service Categories** | Organize services by category with labor charges and priorities |
| **Service Requests** | Log customer requests with problem description and priority |
| **Service Records** | Track service execution, dates, remarks, and completion status |
| **Service Status** | Define and manage workflow statuses |
| **Mechanic Management** | Manage mechanics, specializations, and availability |
| **Mechanic Assignments** | Assign mechanics to service requests, track hours worked |
| **Feedback** | Collect service ratings and customer comments |
| **Invoicing** | Generate invoices with tax calculations |
| **Invoice Items** | Itemized billing for services and parts |
| **Payments** | Record payments with transaction tracking |
| **Payment Modes** | Configure payment methods (UPI, Card, Cash, etc.) |
| **Spare Parts** | Inventory of spare parts with pricing |
| **Suppliers** | Manage supplier contacts and ratings |
| **Purchase Orders** | Track part orders from suppliers |
| **Full Data View** | Consolidated JOIN view across customers, vehicles, services & mechanics |

### Additional Frontend Features

- 🔍 **Real-time Search** — Filter any table instantly
- ↕️ **Column Sorting** — Sort data ascending/descending on any column
- ✏️ **Inline Edit** — Edit records via modal form
- ➕ **Quick Add** — Add new records from any table page
- 🗑️ **Delete with Confirmation** — Safe deletion with confirmation dialogs
- 📊 **Dashboard Stats** — At-a-glance record counts for key tables
- 🔔 **Toast Notifications** — Success/error feedback on every action

---

## 🛠️ Tech Stack

### Backend
| Technology | Purpose |
|---|---|
| **Python 3.x** | Runtime |
| **Flask 3.1.1** | Web framework & REST API |
| **Flask-CORS 5.0.1** | Cross-origin request handling |
| **MySQL Connector 9.2.0** | Database driver |
| **MySQL** | Relational database (18 tables) |

### Frontend
| Technology | Purpose |
|---|---|
| **HTML5** | Structure |
| **TailwindCSS (CDN)** | Utility-first styling |
| **Vanilla JavaScript** | Application logic & DOM manipulation |
| **Iconify (Lucide)** | Icon set |
| **Plus Jakarta Sans** | Typography (Google Fonts) |

---

## 🏗️ Architecture

```
┌──────────────────────────────────────────────────────────┐
│                    FRONTEND (Browser)                     │
│  ┌────────────┐  ┌────────────┐  ┌────────────────────┐  │
│  │ index.html │  │  style.css │  │      app.js        │  │
│  │  (Layout)  │  │  (Styles)  │  │ (Logic & API calls)│  │
│  └────────────┘  └────────────┘  └─────────┬──────────┘  │
│                                            │              │
└────────────────────────────────────────────┼──────────────┘
                                             │ HTTP (REST)
                                             │ JSON
┌────────────────────────────────────────────┼──────────────┐
│                 BACKEND (Flask)             │              │
│  ┌─────────────────────────────────────────┴───────────┐  │
│  │                    app.py                            │  │
│  │  • Generic CRUD engine (auto-registers 18 tables)   │  │
│  │  • /stats endpoint (record counts)                  │  │
│  │  • /full_data endpoint (multi-table JOIN)            │  │
│  │  • JSON serialization (date, decimal handling)       │  │
│  └─────────────────────────────────────┬───────────────┘  │
│                                        │                  │
└────────────────────────────────────────┼──────────────────┘
                                         │ mysql.connector
                                         ▼
┌──────────────────────────────────────────────────────────┐
│               MySQL Database                             │
│           vehicleservicecenterdb                         │
│                                                          │
│   18 Tables: customer, vehicle, vehicle_type, service,   │
│   service_category, service_request, service_record,     │
│   service_status, mechanic, mechanic_assignment,         │
│   feedback, invoice, invoice_item, payment,              │
│   payment_mode, spare_part, supplier, purchase_order     │
└──────────────────────────────────────────────────────────┘
```

---

## 🗃️ Database Schema

The system uses **18 normalized tables** organized into the following domains:

### Core Entities

```
customer ──────────< vehicle >────────── vehicle_type
   │                    │
   │                    │
   │              service_request >────── service_status
   │                    │
   │              ┌─────┴─────┐
   │              │           │
   │        service_record  mechanic_assignment
   │              │           │
   │           service     mechanic
   │              │
   │        service_category
   │
   └── feedback
```

### Financial Entities

```
service_request ──── invoice ──────< invoice_item
                        │
                     payment >────── payment_mode
```

### Supply Chain

```
supplier ──────< purchase_order
spare_part
```

### Table Details

| Table | Primary Key | Key Fields |
|---|---|---|
| `customer` | `customer_id` | name, phone, email, address, registration_date |
| `vehicle` | `vehicle_id` | vehicle_number, model, manufacture_year, FK→customer, FK→vehicle_type |
| `vehicle_type` | `vehicle_type_id` | type_name, fuel_type, engine_capacity |
| `service` | `service_id` | service_name, service_cost, estimated_time, FK→service_category |
| `service_category` | `service_category_id` | category_name, labor_charge, priority_level |
| `service_request` | `request_id` | request_date, problem_description, priority_level, FK→vehicle, FK→service_status |
| `service_record` | `record_id` | service_date, remarks, completion_status, FK→service_request, FK→service |
| `service_status` | `status_id` | status_name, is_final, is_active |
| `mechanic` | `mechanic_id` | name, specialization, phone, experience_years, is_available |
| `mechanic_assignment` | `assignment_id` | assigned_date, work_status, hours_worked, FK→mechanic, FK→service_request |
| `feedback` | `feedback_id` | service_rating, comments, FK→customer, FK→service_request |
| `invoice` | `invoice_id` | invoice_date, total_amount, tax_amount, invoice_status, FK→service_request |
| `invoice_item` | `item_id` | item_type, quantity, item_cost, FK→invoice |
| `payment` | `payment_id` | payment_date, amount_paid, transaction_id, FK→invoice, FK→payment_mode |
| `payment_mode` | `payment_mode_id` | mode_name, provider, transaction_fee |
| `spare_part` | `part_id` | part_name, part_price |
| `supplier` | `supplier_id` | supplier_name, contact_number, email, rating |
| `purchase_order` | `order_id` | order_date, total_amount, order_status, expected_delivery, FK→supplier |

---

## 📡 API Reference

**Base URL:** `http://127.0.0.1:5000`

### Global Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/` | Health check — returns `{"status": "ok"}` |
| `GET` | `/stats` | Record counts for all 18 tables |
| `GET` | `/full_data` | Joined view: Customer → Vehicle → Service → Mechanic |

### Generic CRUD (applies to all 18 tables)

Replace `{table}` with any table name (e.g., `customer`, `vehicle`, `service`, etc.)

| Method | Endpoint | Description | Request Body |
|---|---|---|---|
| `GET` | `/{table}` | List all records | — |
| `POST` | `/{table}` | Create a new record | JSON with field values |
| `PUT` | `/{table}/{id}` | Update a record by ID | JSON with fields to update |
| `DELETE` | `/{table}/{id}` | Delete a record by ID | — |

### Example: Create a Customer

```bash
curl -X POST http://127.0.0.1:5000/customer \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Ravi Kumar",
    "phone_number": "9876543210",
    "email": "ravi@email.com",
    "address": "Chennai, TN",
    "registration_date": "2026-04-22"
  }'
```

**Response:**
```json
{
  "message": "customer added",
  "id": 1
}
```

### Example: Get All Vehicles

```bash
curl http://127.0.0.1:5000/vehicle
```

**Response:**
```json
[
  {
    "vehicle_id": 1,
    "vehicle_number": "TN01AB1234",
    "model": "Swift",
    "manufacture_year": 2022,
    "customer_id": 1,
    "vehicle_type_id": 2
  }
]
```

---

## 🚀 Getting Started

### Prerequisites

- **Python 3.8+** — [Download](https://www.python.org/downloads/)
- **MySQL 8.0+** — [Download](https://dev.mysql.com/downloads/)
- A modern web browser (Chrome, Edge, Firefox)

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/vehicle-service-center.git
cd vehicle-service-center
```

### 2. Set Up the Database

Create the database in MySQL:

```sql
CREATE DATABASE vehicleservicecenterdb;
USE vehicleservicecenterdb;
```

> **Note:** You need to create the 18 tables in MySQL with the schema described above. Use the table details section as reference for column names and types.

### 3. Configure Database Connection

Edit `backend/app.py` and update the `DB_CONFIG` dictionary with your MySQL credentials:

```python
DB_CONFIG = {
    'host': '127.0.0.1',
    'user': 'root',
    'password': 'your_password',    # ← Change this
    'database': 'vehicleservicecenterdb',
    'port': 3306
}
```

### 4. Install Backend Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 5. Start the Backend Server

```bash
python app.py
```

You should see:
```
=== Vehicle Service Center - Backend API Server ===
=== Running on http://127.0.0.1:5000 ===
```

### 6. Launch the Frontend

Open `frontend/index.html` directly in your browser, or serve it with a local server:

```bash
cd frontend
python -m http.server 8080
```

Then visit: **http://localhost:8080**

---

## 📁 Project Structure

```
vehicle-service-center/
│
├── backend/
│   ├── app.py                 # Flask API server (all 18 CRUD endpoints)
│   └── requirements.txt       # Python dependencies
│
├── frontend/
│   ├── index.html             # Main dashboard UI
│   ├── style.css              # Custom styles (nav, modals, animations)
│   └── app.js                 # Frontend logic (API calls, rendering, modals)
│
└── README.md                  # This file
```

---

## 📖 Usage Guide

### Dashboard
The landing page shows real-time **record counts** for Customers, Vehicles, Services, Mechanics, Invoices, and Payments. Use the **Quick Actions** buttons to jump to any section.

### Managing Records
1. Navigate to any table using the **top navigation bar** or the **More** dropdown
2. Click **➕ Add** to create a new record
3. Fill in the modal form and click **Save**
4. Click the **✏️ pencil icon** on any row to edit
5. Click the **🗑️ trash icon** to delete (with confirmation)

### Searching & Sorting
- Use the **search bar** at the top of any table to filter records in real-time
- Click any **column header** to sort ascending/descending

### Full Data View
Navigate to **Full Data** to see a consolidated view that JOINs data across Customer → Vehicle → Service Request → Service Record → Mechanic Assignment tables.

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -m 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Open a Pull Request

---

## 📄 License

This project is developed for educational purposes. Feel free to use and modify it.

---

<p align="center">
  Built with ❤️ using Flask & JavaScript
</p>
