/**
 * Table metadata configuration — ported from the original app.js
 * key -> {label, icon, pk, cols:[{key,label,type}]}
 */
export const TABLES = {
  customer: {
    label: 'Customers', icon: 'Users', pk: 'customer_id', cols: [
      { key: 'customer_id', label: 'ID' }, { key: 'name', label: 'Name' }, { key: 'phone_number', label: 'Phone' },
      { key: 'email', label: 'Email' }, { key: 'address', label: 'Address' }, { key: 'registration_date', label: 'Reg Date', type: 'date' }
    ]
  },
  vehicle: {
    label: 'Vehicles', icon: 'Truck', pk: 'vehicle_id', cols: [
      { key: 'vehicle_id', label: 'ID' }, { key: 'vehicle_number', label: 'Number' }, { key: 'model', label: 'Model' },
      { key: 'manufacture_year', label: 'Year', type: 'number' }, { key: 'customer_id', label: 'Cust ID', type: 'number' },
      { key: 'vehicle_type_id', label: 'Type ID', type: 'number' }
    ]
  },
  vehicle_type: {
    label: 'Vehicle Types', icon: 'Car', pk: 'vehicle_type_id', cols: [
      { key: 'vehicle_type_id', label: 'ID' }, { key: 'type_name', label: 'Type' }, { key: 'fuel_type', label: 'Fuel' },
      { key: 'engine_capacity', label: 'Engine' }, { key: 'description', label: 'Desc' }, { key: 'is_active', label: 'Active' }
    ]
  },
  service: {
    label: 'Services', icon: 'Wrench', pk: 'service_id', cols: [
      { key: 'service_id', label: 'ID' }, { key: 'service_name', label: 'Name' }, { key: 'service_cost', label: 'Cost', type: 'number' },
      { key: 'estimated_time', label: 'Est Time' }, { key: 'service_category_id', label: 'Cat ID', type: 'number' },
      { key: 'is_active', label: 'Active' }
    ]
  },
  service_category: {
    label: 'Service Categories', icon: 'Layers', pk: 'service_category_id', cols: [
      { key: 'service_category_id', label: 'ID' }, { key: 'category_name', label: 'Category' }, { key: 'description', label: 'Desc' },
      { key: 'labor_charge', label: 'Labor', type: 'number' }, { key: 'priority_level', label: 'Priority' },
      { key: 'is_active', label: 'Active' }
    ]
  },
  service_request: {
    label: 'Service Requests', icon: 'FileText', pk: 'request_id', cols: [
      { key: 'request_id', label: 'ID' }, { key: 'request_date', label: 'Date', type: 'date' },
      { key: 'problem_description', label: 'Problem' }, { key: 'priority_level', label: 'Priority' },
      { key: 'vehicle_id', label: 'Vehicle ID', type: 'number' }, { key: 'status_id', label: 'Status ID', type: 'number' }
    ]
  },
  service_record: {
    label: 'Service Records', icon: 'ClipboardList', pk: 'record_id', cols: [
      { key: 'record_id', label: 'ID' }, { key: 'service_date', label: 'Date', type: 'date' },
      { key: 'remarks', label: 'Remarks' }, { key: 'completion_status', label: 'Status' },
      { key: 'request_id', label: 'Req ID', type: 'number' }, { key: 'service_id', label: 'Svc ID', type: 'number' }
    ]
  },
  service_status: {
    label: 'Service Status', icon: 'Activity', pk: 'status_id', cols: [
      { key: 'status_id', label: 'ID' }, { key: 'status_name', label: 'Status' }, { key: 'description', label: 'Desc' },
      { key: 'last_updated', label: 'Updated', type: 'date' }, { key: 'is_final', label: 'Final' },
      { key: 'is_active', label: 'Active' }
    ]
  },
  mechanic: {
    label: 'Mechanics', icon: 'HardHat', pk: 'mechanic_id', cols: [
      { key: 'mechanic_id', label: 'ID' }, { key: 'name', label: 'Name' }, { key: 'specialization', label: 'Specialization' },
      { key: 'phone_number', label: 'Phone' }, { key: 'experience_years', label: 'Exp (yrs)', type: 'number' },
      { key: 'is_available', label: 'Available' }
    ]
  },
  mechanic_assignment: {
    label: 'Assignments', icon: 'UserCheck', pk: 'assignment_id', cols: [
      { key: 'assignment_id', label: 'ID' }, { key: 'assigned_date', label: 'Date', type: 'date' },
      { key: 'work_status', label: 'Status' }, { key: 'hours_worked', label: 'Hours', type: 'number' },
      { key: 'mechanic_id', label: 'Mech ID', type: 'number' }, { key: 'request_id', label: 'Req ID', type: 'number' }
    ]
  },
  feedback: {
    label: 'Feedback', icon: 'MessageSquare', pk: 'feedback_id', cols: [
      { key: 'feedback_id', label: 'ID' }, { key: 'service_rating', label: 'Rating', type: 'number' },
      { key: 'comments', label: 'Comments' }, { key: 'feedback_date', label: 'Date', type: 'date' },
      { key: 'customer_id', label: 'Cust ID', type: 'number' }, { key: 'request_id', label: 'Req ID', type: 'number' }
    ]
  },
  invoice: {
    label: 'Invoices', icon: 'Receipt', pk: 'invoice_id', cols: [
      { key: 'invoice_id', label: 'ID' }, { key: 'invoice_date', label: 'Date', type: 'date' },
      { key: 'total_amount', label: 'Total', type: 'number' }, { key: 'tax_amount', label: 'Tax', type: 'number' },
      { key: 'invoice_status', label: 'Status' }, { key: 'request_id', label: 'Req ID', type: 'number' }
    ]
  },
  invoice_item: {
    label: 'Invoice Items', icon: 'List', pk: 'item_id', cols: [
      { key: 'item_id', label: 'ID' }, { key: 'item_type', label: 'Type' }, { key: 'quantity', label: 'Qty', type: 'number' },
      { key: 'item_cost', label: 'Cost', type: 'number' }, { key: 'reference_id', label: 'Ref ID', type: 'number' },
      { key: 'invoice_id', label: 'Inv ID', type: 'number' }
    ]
  },
  payment: {
    label: 'Payments', icon: 'CreditCard', pk: 'payment_id', cols: [
      { key: 'payment_id', label: 'ID' }, { key: 'payment_date', label: 'Date', type: 'date' },
      { key: 'amount_paid', label: 'Amount', type: 'number' }, { key: 'transaction_id', label: 'Txn ID' },
      { key: 'invoice_id', label: 'Inv ID', type: 'number' }, { key: 'payment_mode_id', label: 'Mode ID', type: 'number' }
    ]
  },
  payment_mode: {
    label: 'Payment Modes', icon: 'Wallet', pk: 'payment_mode_id', cols: [
      { key: 'payment_mode_id', label: 'ID' }, { key: 'mode_name', label: 'Mode' }, { key: 'provider', label: 'Provider' },
      { key: 'transaction_fee', label: 'Fee', type: 'number' }, { key: 'supported_currency', label: 'Currency' },
      { key: 'is_active', label: 'Active' }
    ]
  },
  spare_part_category: {
    label: 'Part Categories', icon: 'Layers', pk: 'part_category_id', cols: [
      { key: 'part_category_id', label: 'ID' }, { key: 'category_name', label: 'Category' },
      { key: 'description', label: 'Desc' }, { key: 'is_active', label: 'Active' }
    ]
  },
  spare_part: {
    label: 'Spare Parts', icon: 'Cog', pk: 'part_id', cols: [
      { key: 'part_id', label: 'ID' }, { key: 'part_name', label: 'Part' },
      { key: 'part_price', label: 'Price', type: 'number' }, { key: 'part_category_id', label: 'Cat ID', type: 'number' },
      { key: 'warranty_period', label: 'Warranty' }, { key: 'is_active', label: 'Active' }
    ]
  },
  inventory: {
    label: 'Inventory', icon: 'Database', pk: 'inventory_id', cols: [
      { key: 'inventory_id', label: 'ID' }, { key: 'part_id', label: 'Part ID', type: 'number' },
      { key: 'quantity_available', label: 'Qty', type: 'number' }, { key: 'reorder_level', label: 'Reorder Lvl', type: 'number' },
      { key: 'last_updated', label: 'Updated', type: 'date' }, { key: 'stock_status', label: 'Status' }
    ]
  },
  supplier: {
    label: 'Suppliers', icon: 'Building', pk: 'supplier_id', cols: [
      { key: 'supplier_id', label: 'ID' }, { key: 'supplier_name', label: 'Name' }, { key: 'contact_number', label: 'Phone' },
      { key: 'email', label: 'Email' }, { key: 'address', label: 'Address' }, { key: 'rating', label: 'Rating', type: 'number' }
    ]
  },
  purchase_order: {
    label: 'Purchase Orders', icon: 'ShoppingCart', pk: 'order_id', cols: [
      { key: 'order_id', label: 'ID' }, { key: 'order_date', label: 'Date', type: 'date' },
      { key: 'total_amount', label: 'Total', type: 'number' }, { key: 'order_status', label: 'Status' },
      { key: 'expected_delivery', label: 'Delivery', type: 'date' }, { key: 'supplier_id', label: 'Supp ID', type: 'number' }
    ]
  },
};

/** Primary nav items (shown in dock) */
export const PRIMARY_TABLES = ['customer', 'vehicle', 'service', 'mechanic', 'invoice', 'payment'];

/** Secondary nav items (shown in staggered menu) */
export const SECONDARY_TABLES = [
  'vehicle_type', 'service_category', 'service_request', 'service_record',
  'service_status', 'mechanic_assignment', 'feedback', 'invoice_item',
  'payment_mode', 'spare_part_category', 'spare_part', 'inventory', 'supplier', 'purchase_order'
];
