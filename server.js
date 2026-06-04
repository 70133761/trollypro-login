const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// MySQL Connection Config (Aap ke database ka naam 'TrollyPro_DB' hai)
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'YOUR_MYSQL_PASSWORD', // <-- Yahan apna MySQL Workbench ka password likhein
    database: 'TrollyPro_DB'         // <-- Aap ka exact DB Name
});

db.connect(err => {
    if (err) {
        console.log("Database Connection Error:", err);
    } else {
        console.log("Success: Connected to TrollyPro_DB via Workbench!");
    }
});

// =========================================================
// 1. CUSTOMER PAGE ROUTES (Aap ki 'Customer' Table ke liye)
// =========================================================

// INSERT CUSTOMER
app.post('/api/customer', (req, res) => {
    const { Cust_ID, First_Name, Last_Name, Email, Phone } = req.body;
    const q = "INSERT INTO Customer (Cust_ID, First_Name, Last_Name, Email, Phone) VALUES (?, ?, ?, ?, ?)";
    db.query(q, [Cust_ID, First_Name, Last_Name, Email, Phone], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Customer registered successfully in Workbench!" });
    });
});

// UPDATE CUSTOMER PHONE
app.put('/api/customer/:id', (req, res) => {
    const { Phone } = req.body;
    const q = "UPDATE Customer SET Phone = ? WHERE Cust_ID = ?";
    db.query(q, [Phone, req.params.id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Customer phone updated successfully!" });
    });
});

// =====================================================
// 2. DRIVER PAGE ROUTES (Aap ki 'Driver' Table ke liye)
// =====================================================

// INSERT DRIVER
app.post('/api/driver', (req, res) => {
    const { Driver_ID, Full_Name, License_No, Status, Experience_Years } = req.body;
    const q = "INSERT INTO Driver (Driver_ID, Full_Name, License_No, Status, Experience_Years) VALUES (?, ?, ?, ?, ?)";
    db.query(q, [Driver_ID, Full_Name, License_No, Status || 'Offline', Experience_Years], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Driver added successfully to Workbench!" });
    });
});

// UPDATE DRIVER STATUS
app.put('/api/driver/:id', (req, res) => {
    const { Status } = req.body; // 'Online', 'Offline', 'On_Trip'
    const q = "UPDATE Driver SET Status = ? WHERE Driver_ID = ?";
    db.query(q, [Status, req.params.id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Driver status updated successfully!" });
    });
});

// =======================================================
// 3. BOOKING PAGE ROUTES (Aap ki 'Booking' Table ke liye)
// =======================================================

// INSERT BOOKING (Create Shifting Booking)
app.post('/api/booking', (req, res) => {
    const { Cust_ID, Reg_No, Pickup_Loc, Drop_Loc, Total_Fare } = req.body;
    const q = "INSERT INTO Booking (Cust_ID, Reg_No, Pickup_Loc, Drop_Loc, Total_Fare) VALUES (?, ?, ?, ?, ?)";
    db.query(q, [Cust_ID, Reg_No || null, Pickup_Loc, Drop_Loc, Total_Fare], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Booking created successfully in Workbench!" });
    });
});

// UPDATE BOOKING STATUS
app.put('/api/booking/:id', (req, res) => {
    const { Booking_Status } = req.body;
    const q = "UPDATE Booking SET Booking_Status = ? WHERE Book_ID = ?";
    db.query(q, [Booking_Status, req.params.id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Booking status updated!" });
    });
});

// =======================================================
// GLOBAL DELETE ROUTE (Kisi bhi Table se delete karne ke liye)
// =======================================================
app.delete('/api/delete/:table/:idColumn/:id', (req, res) => {
    const { table, idColumn, id } = req.params;
    const q = `DELETE FROM ${table} WHERE ${idColumn} = ?`;
    db.query(q, [id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.json({ message: `Record deleted from ${table} table successfully!` });
    });
});

app.listen(5000, () => console.log("TrollyPro Server running on port 5000"));