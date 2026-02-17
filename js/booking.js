document.addEventListener('DOMContentLoaded', () => {

    // ================= 1. MEDICAL DATA =================
    const medicalData = {
        "General Medicine": { docs: ["Dr. Sharma | MBBS, MD (Internal) | 12 Yrs Exp", "Dr. Rao | MBBS | 8 Yrs Exp"], fee: 300, limit: 12 },
        "Cardiology": { docs: ["Dr. Gupta | MBBS, MS, M.Ch (Cardio) | 15 Yrs Exp", "Dr. Iyer | MBBS, MD | 10 Yrs Exp"], fee: 700, limit: 5 },
        "Neurology": { docs: ["Dr. Khan | MBBS, MD, DM (Neuro) | 20 Yrs Exp", "Dr. Singh | MBBS, MD | 9 Yrs Exp"], fee: 700, limit: 4 },
        "Dermatology": { docs: ["Dr. Kapoor | MBBS, DDVL (Skin) | 11 Yrs Exp", "Dr. Malhotra | MBBS, MD | 7 Yrs Exp"], fee: 400, limit: 8 },
        "Orthopedics": { docs: ["Dr. Verma | MS (Orthopedics) | 14 Yrs Exp", "Dr. Reddy | MBBS, MS | 10 Yrs Exp"], fee: 600, limit: 6 },
        
        // NEW DEPARTMENTS
        "Ophthalmology": { docs: ["Dr. Das | MBBS, MS (Ophth) | 12 Yrs Exp", "Dr. Mehta | MBBS, DO | 8 Yrs Exp"], fee: 500, limit: 15 },
        "ENT": { docs: ["Dr. Nair | MBBS, MS (ENT) | 10 Yrs Exp", "Dr. Joshi | MBBS, DLO | 6 Yrs Exp"], fee: 400, limit: 12 },
        "Gastroenterology": { docs: ["Dr. Bisht | MD, DM (Gastro) | 14 Yrs Exp", "Dr. Patel | MBBS, MD | 9 Yrs Exp"], fee: 650, limit: 5 },
        "Hepatology": { docs: ["Dr. Anand | MD, DM (Hepatology) | 18 Yrs Exp"], fee: 800, limit: 3 },
        "Pulmonology": { docs: ["Dr. Souza | MD, DM (Pulmo) | 13 Yrs Exp", "Dr. Ali | MBBS, MD | 9 Yrs Exp"], fee: 600, limit: 6 },
        "Gynecology": { docs: ["Dr. Mrs. Kaur | MBBS, MS (OBG) | 16 Yrs Exp", "Dr. Mrs. Devi | MBBS, DGO | 10 Yrs Exp"], fee: 500, limit: 10 },
        "Podiatry": { docs: ["Dr. Feet | DPM (Podiatry) | 8 Yrs Exp"], fee: 450, limit: 8 },
    };

    // BODY PART MAPPING
    const regionMapping = {
        "head": { 
            title: "Head & Neck Area", 
            options: [
                { label: "Neurology (Brain/Headache)", dept: "Neurology" },
                { label: "Ophthalmology (Eyes)", dept: "Ophthalmology" },
                { label: "ENT (Ear/Nose/Throat)", dept: "ENT" }
            ] 
        },
        "eye": {
            title: "Eye Care",
            options: [
                { label: "Ophthalmology (Eyes)", dept: "Ophthalmology" }
            ]
        },
        "nose": {
            title: "Nose / ENT",
            options: [
                { label: "ENT Specialist", dept: "ENT" }
            ]
        },
        "ear": {
            title: "Ear / ENT",
            options: [
                { label: "ENT Specialist", dept: "ENT" }
            ]
        },
        "chest": { 
            title: "Chest Area", 
            options: [
                { label: "Cardiology (Heart)", dept: "Cardiology" },
                { label: "Pulmonology (Lungs)", dept: "Pulmonology" },
                { label: "General Medicine", dept: "General Medicine" }
            ] 
        },
        "heart": {
            title: "Heart Care",
            options: [
                { label: "Cardiology", dept: "Cardiology" }
            ]
        },
        "lungs": {
            title: "Lung Care",
            options: [
                { label: "Pulmonology", dept: "Pulmonology" }
            ]
        },
        "abdomen": { 
            title: "Abdomen / Stomach", 
            options: [
                { label: "Gastroenterology (Stomach/Digestion)", dept: "Gastroenterology" },
                { label: "Hepatology (Liver)", dept: "Hepatology" },
                { label: "General Medicine", dept: "General Medicine" }
            ] 
        },
        "stomach": {
            title: "Stomach Care",
            options: [
                { label: "Gastroenterology", dept: "Gastroenterology" }
            ]
        },
        "liver": {
            title: "Liver Care",
            options: [
                { label: "Hepatology", dept: "Hepatology" }
            ]
        },
        "pelvis": { 
            title: "Lower Abdomen", 
            options: [
                { label: "Gynecology (Women's Health)", dept: "Gynecology" },
                { label: "General Medicine", dept: "General Medicine" }
            ] 
        },
        "arms": { 
            title: "Arms & Skin", 
            options: [
                { label: "Orthopedics (Bones/Joints)", dept: "Orthopedics" },
                { label: "Dermatology (Skin)", dept: "Dermatology" }
            ] 
        },
        "legs": { 
            title: "Legs", 
            options: [
                { label: "Orthopedics", dept: "Orthopedics" },
                { label: "Dermatology", dept: "Dermatology" }
            ] 
        },
        "knees": {
            title: "Knee Problems",
            options: [
                { label: "Orthopedics (Knee Specialist)", dept: "Orthopedics" }
            ]
        },
        "feet": { 
            title: "Foot Care", 
            options: [
                { label: "Podiatry (Foot Specialist)", dept: "Podiatry" },
                { label: "Orthopedics", dept: "Orthopedics" }
            ] 
        },
        "neck": {
            title: "Neck Area",
            options: [
                { label: "ENT", dept: "ENT" },
                { label: "Orthopedics (Spine/Neck)", dept: "Orthopedics" }
            ]
        }
    };

    // ================= 2. DOM ELEMENTS =================
    const bookingForm = document.getElementById('bookingForm');
    const deptSelect = document.getElementById('deptSelect');
    const docSelect = document.getElementById('docSelect');
    const appDateInput = document.getElementById('appDate');
    const feeDisplay = document.getElementById('feeDisplay');
    const symptomsArea = document.getElementById('symptoms');
    const severitySelect = document.getElementById('severity');
    const submitBtn = bookingForm.querySelector('.btn-submit');
    const urgencyNotice = document.getElementById('urgencyNotice');

    // Body Map & Modal Elements
    const bodyParts = document.querySelectorAll('.body-part');
    const modal = document.getElementById('bodyPartModal');
    const closeModal = document.querySelector('.close-modal');
    const modalTitle = document.getElementById('modalTitle');
    const modalOptions = document.getElementById('modalOptions');

    // ================= 3. AI URGENCY LOGIC =================
    const criticalKeywords = ["chest pain", "breathless", "bleeding", "unconscious", "stroke", "seizure", "fracture", "severe"];

    symptomsArea.addEventListener('input', (e) => {
        const text = e.target.value.toLowerCase();
        const isCritical = criticalKeywords.some(k => text.includes(k));

        if (isCritical) {
            severitySelect.value = "High";
            submitBtn.classList.add('pulse-urgent');
            urgencyNotice.style.display = "block";
        } else {
            submitBtn.classList.remove('pulse-urgent');
            urgencyNotice.style.display = "none";
        }
    });

    // ================= 4. FETCH APPOINTMENTS =================
    async function getAppointments() {
        try {
            const res = await fetch('http://localhost:3000/api/appointments');
            return await res.json();
        } catch (e) { return []; }
    }

    // ================= 5. UPDATE DOCTORS =================
    async function updateDoctorList() {
        const dept = deptSelect.value;
        const selectedDate = appDateInput.value;
        const appointments = await getAppointments();

        docSelect.innerHTML = '<option value="">Select Doctor</option>';
        docSelect.disabled = true;

        if (dept && medicalData[dept]) {
            docSelect.disabled = false;
            const limit = medicalData[dept].limit;

            medicalData[dept].docs.forEach(doc => {
                let status = "Available";
                let full = false;

                if (selectedDate) {
                    const count = appointments.filter(a =>
                        a.doctor.includes(doc.split('|')[0].trim()) &&
                        a.appointment_date?.startsWith(selectedDate) &&
                        a.status !== 'cancelled'
                    ).length;

                    const remaining = limit - count;

                    if (remaining <= 0) { status = "FULL"; full = true; }
                    else status = `${remaining} slots left`;
                }

                const opt = document.createElement('option');
                opt.value = doc;
                opt.textContent = `${doc} — [${status}]`;
                if (full) opt.disabled = true;
                docSelect.appendChild(opt);
            });

            feeDisplay.textContent = `Consultation Fee: ₹${medicalData[dept].fee}`;
        }
    }

    deptSelect.addEventListener('change', updateDoctorList);
    appDateInput.addEventListener('change', updateDoctorList);

    // ================= 6. BODY MAP LOGIC =================

    function handleBodyClick(e) {
        // Prevent bubbling if clicking a detail part inside a group
        e.stopPropagation();

        const region = e.currentTarget.dataset.region;
        const mapping = regionMapping[region];

        // Reset visual selection
        bodyParts.forEach(p => p.classList.remove('selected-part'));
        e.currentTarget.classList.add('selected-part');

        if (mapping) {
            // If only one option, auto-select
            if (mapping.options.length === 1) {
                deptSelect.value = mapping.options[0].dept;
                updateDoctorList();
                // Optional: Flash success or scroll to form
            } else {
                // Show Modal for sub-selection
                showModal(mapping.title, mapping.options);
            }
        }
    }

    bodyParts.forEach(part => {
        part.addEventListener('click', handleBodyClick);
    });

    // Modal Functions
    function showModal(title, options) {
        modalTitle.textContent = title;
        modalOptions.innerHTML = '';
        
        options.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'modal-btn';
            btn.textContent = opt.label;
            btn.onclick = () => {
                deptSelect.value = opt.dept;
                updateDoctorList();
                closeModalFunc();
            };
            modalOptions.appendChild(btn);
        });

        modal.style.display = "block";
    }

    function closeModalFunc() {
        modal.style.display = "none";
    }

    closeModal.addEventListener('click', closeModalFunc);
    window.addEventListener('click', (e) => {
        if (e.target == modal) {
            closeModalFunc();
        }
    });

    // ================= 7. FORM SUBMIT =================
    bookingForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const formData = {
            name: bookingForm.name.value,
            email: bookingForm.email.value,
            phone: bookingForm.phone.value,
            dob: bookingForm.dob.value,
            bloodGroup: bookingForm.bloodGroup.value,
            appointmentDate: bookingForm.appDate.value,
            department: deptSelect.value,
            doctor: docSelect.value,
            severity: severitySelect.value,
            address: bookingForm.address.value,
            symptoms: symptomsArea.value
        };

        try {
            const res = await fetch('http://localhost:3000/api/appointments', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            const data = await res.json();
            alert(data.message); 
            bookingForm.reset();
            docSelect.disabled = true;
            feeDisplay.textContent = "Consultation Fee: ₹0";
        } catch (err) {
            alert('❌ Booking failed');
            console.error(err);
        }
    });

});
