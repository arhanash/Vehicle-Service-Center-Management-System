"""
Vehicle Service Center - Flask Backend (Full Database)
All 18 tables with CRUD endpoints.
"""
from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector
from mysql.connector import Error
from datetime import date, datetime
from decimal import Decimal

app = Flask(__name__)
CORS(app)

DB_CONFIG = {
    'host': '127.0.0.1',
    'user': 'root',
    'password': '50906',
    'database': 'vehicleservicecenterdb',
    'port': 3306
}

# ─── Table metadata: table_name -> (pk_column, all_columns_except_pk) ───
TABLES = {
    'customer': ('customer_id', ['name','phone_number','email','address','registration_date']),
    'vehicle': ('vehicle_id', ['vehicle_number','model','manufacture_year','customer_id','vehicle_type_id']),
    'vehicle_type': ('vehicle_type_id', ['type_name','fuel_type','engine_capacity','description','is_active']),
    'service': ('service_id', ['service_name','service_cost','estimated_time','service_category_id','is_active']),
    'service_category': ('service_category_id', ['category_name','description','labor_charge','priority_level','is_active']),
    'service_record': ('record_id', ['service_date','remarks','completion_status','request_id','service_id']),
    'service_request': ('request_id', ['request_date','problem_description','priority_level','vehicle_id','status_id']),
    'service_status': ('status_id', ['status_name','description','last_updated','is_final','is_active']),
    'mechanic': ('mechanic_id', ['name','specialization','phone_number','experience_years','is_available']),
    'mechanic_assignment': ('assignment_id', ['assigned_date','work_status','hours_worked','mechanic_id','request_id']),
    'feedback': ('feedback_id', ['service_rating','comments','feedback_date','customer_id','request_id']),
    'invoice': ('invoice_id', ['invoice_date','total_amount','tax_amount','invoice_status','request_id']),
    'invoice_item': ('item_id', ['item_type','quantity','item_cost','reference_id','invoice_id']),
    'payment': ('payment_id', ['payment_date','amount_paid','transaction_id','invoice_id','payment_mode_id']),
    'payment_mode': ('payment_mode_id', ['mode_name','provider','transaction_fee','supported_currency','is_active']),
    'spare_part': ('part_id', ['part_name','part_price','part_category_id','warranty_period','is_active']),
    'spare_part_category': ('part_category_id', ['category_name','description','is_active']),
    'inventory': ('inventory_id', ['part_id','quantity_available','reorder_level','last_updated','stock_status']),
    'supplier': ('supplier_id', ['supplier_name','contact_number','email','address','rating']),
    'purchase_order': ('order_id', ['order_date','total_amount','order_status','expected_delivery','supplier_id']),
}

def get_db():
    try:
        return mysql.connector.connect(**DB_CONFIG)
    except Error as e:
        print(f"DB Error: {e}")
        return None

def serialize(row, cols):
    result = {}
    for k, v in zip(cols, row):
        if isinstance(v, (date, datetime)):
            result[k] = v.isoformat()
        elif isinstance(v, Decimal):
            result[k] = float(v)
        else:
            result[k] = v
    return result

# ─── Health ──────────────────────────────────
@app.route('/')
def health():
    conn = get_db()
    if conn:
        conn.close()
        return jsonify({'status': 'ok'})
    return jsonify({'status': 'error'}), 500

# ─── Stats ───────────────────────────────────
@app.route('/stats')
def stats():
    conn = get_db()
    if not conn:
        return jsonify({'error': 'DB failed'}), 500
    try:
        cur = conn.cursor()
        s = {}
        for t in TABLES:
            cur.execute(f"SELECT COUNT(*) FROM {t}")
            s[t] = cur.fetchone()[0]
        return jsonify(s)
    except Error as e:
        return jsonify({'error': str(e)}), 500
    finally:
        cur.close()
        conn.close()

# ─── Generic CRUD for all tables ─────────────
def register_crud(table, pk, fields):
    route = f'/{table}'
    all_fields = [pk] + fields

    def get_all():
        conn = get_db()
        if not conn:
            return jsonify({'error': 'DB failed'}), 500
        try:
            cur = conn.cursor()
            cur.execute(f"SELECT * FROM {table}")
            cols = [d[0] for d in cur.description]
            rows = cur.fetchall()
            return jsonify([serialize(r, cols) for r in rows])
        except Error as e:
            return jsonify({'error': str(e)}), 500
        finally:
            cur.close()
            conn.close()

    def create():
        data = request.get_json()
        conn = get_db()
        if not conn:
            return jsonify({'error': 'DB failed'}), 500
        try:
            cur = conn.cursor()
            # Auto-generate next ID if PK not provided
            if pk not in data or data[pk] is None or data[pk] == '':
                cur.execute(f"SELECT COALESCE(MAX({pk}), 0) + 1 FROM {table}")
                next_id = cur.fetchone()[0]
                data[pk] = next_id
            fs, vs, ps = [], [], []
            for k in all_fields:
                if k in data and data[k] is not None and data[k] != '':
                    fs.append(k)
                    vs.append(data[k])
                    ps.append('%s')
            q = f"INSERT INTO {table} ({','.join(fs)}) VALUES ({','.join(ps)})"
            cur.execute(q, vs)
            conn.commit()
            return jsonify({'message': f'{table} added', 'id': data.get(pk, cur.lastrowid)}), 201
        except Error as e:
            conn.rollback()
            return jsonify({'error': str(e)}), 500
        finally:
            cur.close()
            conn.close()

    def update(record_id):
        data = request.get_json()
        conn = get_db()
        if not conn:
            return jsonify({'error': 'DB failed'}), 500
        try:
            cur = conn.cursor()
            sets, vals = [], []
            for k in fields:
                if k in data:
                    sets.append(f"{k}=%s")
                    vals.append(data[k] if data[k] != '' else None)
            if not sets:
                return jsonify({'error': 'Nothing to update'}), 400
            vals.append(record_id)
            q = f"UPDATE {table} SET {','.join(sets)} WHERE {pk}=%s"
            cur.execute(q, vals)
            conn.commit()
            if cur.rowcount == 0:
                return jsonify({'error': 'Not found'}), 404
            return jsonify({'message': f'{table} updated'})
        except Error as e:
            conn.rollback()
            return jsonify({'error': str(e)}), 500
        finally:
            cur.close()
            conn.close()

    def delete(record_id):
        conn = get_db()
        if not conn:
            return jsonify({'error': 'DB failed'}), 500
        try:
            cur = conn.cursor()
            cur.execute(f"DELETE FROM {table} WHERE {pk}=%s", (record_id,))
            conn.commit()
            if cur.rowcount == 0:
                return jsonify({'error': 'Not found'}), 404
            return jsonify({'message': f'{table} deleted'})
        except Error as e:
            conn.rollback()
            return jsonify({'error': str(e)}), 500
        finally:
            cur.close()
            conn.close()

    # Register with unique endpoint names
    app.add_url_rule(route, f'get_{table}', get_all, methods=['GET'])
    app.add_url_rule(route, f'create_{table}', create, methods=['POST'])
    app.add_url_rule(f'{route}/<int:record_id>', f'update_{table}', update, methods=['PUT'])
    app.add_url_rule(f'{route}/<int:record_id>', f'delete_{table}', delete, methods=['DELETE'])

# Register CRUD for all tables
for tbl, (pk, flds) in TABLES.items():
    register_crud(tbl, pk, flds)

# ─── Full Data JOIN ──────────────────────────
@app.route('/full_data')
def full_data():
    conn = get_db()
    if not conn:
        return jsonify({'error': 'DB failed'}), 500
    try:
        cur = conn.cursor()
        q = """
            SELECT c.name AS customer_name, v.vehicle_number, v.model,
                   s.service_name, s.service_cost, sr2.completion_status,
                   m.name AS mechanic_name
            FROM customer c
            JOIN vehicle v ON c.customer_id = v.customer_id
            JOIN service_request sr ON v.vehicle_id = sr.vehicle_id
            JOIN service_record sr2 ON sr.request_id = sr2.request_id
            JOIN service s ON sr2.service_id = s.service_id
            LEFT JOIN mechanic_assignment ma ON sr.request_id = ma.request_id
            LEFT JOIN mechanic m ON ma.mechanic_id = m.mechanic_id
            ORDER BY c.name
        """
        cur.execute(q)
        cols = [d[0] for d in cur.description]
        return jsonify([serialize(r, cols) for r in cur.fetchall()])
    except Error as e:
        return jsonify({'error': str(e)}), 500
    finally:
        cur.close()
        conn.close()

if __name__ == '__main__':
    print("\n=== Vehicle Service Center - Backend API Server ===")
    print("=== Running on http://127.0.0.1:5000 ===\n")
    app.run(debug=True, host='127.0.0.1', port=5000)
