import mysql.connector
conn = mysql.connector.connect(host='127.0.0.1', user='root', password='50906', database='vehicleservicecenterdb', port=3306)
cur = conn.cursor()
tables = ['customer','vehicle','vehicle_type','service','service_category','service_record','service_request','service_status','mechanic','mechanic_assignment','feedback','invoice','invoice_item','payment','payment_mode','spare_part','supplier','purchase_order']
for t in tables:
    cur.execute(f"DESCRIBE {t}")
    print(f"\n{t.upper()}:")
    for r in cur.fetchall():
        print(f"  {r}")
    cur.execute(f"SELECT COUNT(*) FROM {t}")
    print(f"  ROW COUNT: {cur.fetchone()[0]}")
conn.close()
