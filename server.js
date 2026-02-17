const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

// ================= 1. DATABASE CONFIG =================

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'priya18', // your MySQL password
    database: 'hospital_db'
});

db.connect(err => {
    if (err) console.error('❌ Database connection failed:', err);
    else console.log('✅ Connected to MySQL Database');
});

// ================= 2. EMAIL CONFIG =================

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'manipriyakoppula@gmail.com',
        pass: 'mtayfwvhfwefufiw'
    }
});

const sendEmail = (to, subject, text) => {
    transporter.sendMail(
        {
            from: 'CarePoint Hospital <manipriyakoppula@gmail.com>',
            to,
            subject,
            text
        },
        (error, info) => {
            if (error) console.log('❌ Email error:', error);
            else console.log('📧 Email sent:', info.response);
        }
    );
};

// ================= 3. API ROUTES =================

// ✅ ROUTE A: CONFIRM BOOKING (NO PAYMENT)
app.post('/api/appointments', (req, res) => {
    const data = req.body;

    const query = `
        INSERT INTO appointments 
        (name, email, phone, dob, blood_group, appointment_date, department, doctor, severity, address, symptoms, status)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'confirmed')
    `;

    const values = [
        data.name,
        data.email,
        data.phone,
        data.dob,
        data.bloodGroup,
        data.appointmentDate,
        data.department,
        data.doctor,
        data.severity,
        data.address,
        data.symptoms
    ];

    db.query(query, values, (err, result) => {
        if (err) {
            console.error(err);
            res.status(500).send({ message: 'Database error' });
        } else {

            // Send confirmation email
            const subject = 'Appointment Confirmed - CarePoint Hospital';
            const body = `Dear ${data.name},

Your appointment has been CONFIRMED successfully.

📅 Date: ${data.appointmentDate}
👨‍⚕️ Doctor: ${data.doctor}
🏥 Department: ${data.department}

Please arrive 10 minutes early.

Regards,
CarePoint Hospital`;

            sendEmail(data.email, subject, body);

            res.status(200).send({
                message: '✅ Booking Confirmed Successfully!',
                appointmentId: result.insertId
            });
        }
    });
});

// ✅ ROUTE B: GET ALL APPOINTMENTS (ADMIN DASHBOARD)
app.get('/api/appointments', (req, res) => {
    const query = 'SELECT * FROM appointments ORDER BY created_at DESC';

    db.query(query, (err, results) => {
        if (err) res.status(500).send('Database error');
        else res.json(results);
    });
});

// ✅ ROUTE C: UPDATE STATUS (CONFIRM / CANCEL)
app.put('/api/appointments/:id', (req, res) => {
    const { status } = req.body;
    const { id } = req.params;

    const updateQuery = 'UPDATE appointments SET status = ? WHERE id = ?';

    db.query(updateQuery, [status, id], err => {
        if (err) {
            console.error(err);
            res.status(500).send('Database error');
            return;
        }

        const selectQuery = 'SELECT * FROM appointments WHERE id = ?';
        db.query(selectQuery, [id], (err, rows) => {
            if (err || rows.length === 0) return;

            const appt = rows[0];
            let subject = '';
            let body = '';

            if (status === 'confirmed') {
                subject = 'Appointment Confirmed - CarePoint Hospital';
                body = `Dear ${appt.name},

Your appointment has been CONFIRMED.

Date: ${new Date(appt.appointment_date).toDateString()}
Doctor: ${appt.doctor}

Thank you,
CarePoint Hospital`;
            } else if (status === 'cancelled') {
                subject = 'Appointment Cancelled - CarePoint Hospital';
                body = `Dear ${appt.name},

Your appointment scheduled on ${new Date(appt.appointment_date).toDateString()} has been CANCELLED.

Please re-book at your convenience.

Regards,
CarePoint Hospital`;
            }

            sendEmail(appt.email, subject, body);
            res.send({ message: 'Status updated & email sent' });
        });
    });
});

// ================= 4. START SERVER =================

app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
});
