// 1. Firebase Imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-auth.js";
import { getFirestore, collection, addDoc, query, onSnapshot, orderBy } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-firestore.js";


const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// --- LOGOUT LOGIC ---
window.logout = () => {
    alert("Logout successfully! Ok");

   
};

// --- 1. LOST & FOUND MODULE ---
window.saveItem = async () => {
    const title = document.getElementById('itemTitle').value;
    const desc = document.getElementById('itemDesc').value;
    const type = document.getElementById('itemStatus').value;

    if (!title || !desc) {
        alert("Please fill all fields!");
        return;
    }

    try {
        await addDoc(collection(db, "lost_found_items"), {
            title,
            description: desc,
            type: type, // "Lost" or "Found"
            status: "Pending",
            timestamp: new Date()
        });
        alert("Item posted successfully!");
        bootstrap.Modal.getInstance(document.getElementById('postItemModal')).hide();
    } catch (e) {
        console.error("Error adding document: ", e);
    }
};

// Real-time listener for Lost & Found Cards
const lostFoundContainer = document.getElementById('lostFoundContainer');
const qItems = query(collection(db, "lost_found_items"), orderBy("timestamp", "desc"));

onSnapshot(qItems, (snapshot) => {
    lostFoundContainer.innerHTML = "";
    snapshot.forEach((doc) => {
        const item = doc.data();
        const badgeColor = item.type === "Lost" ? "danger" : "primary";
        
        lostFoundContainer.innerHTML += `
            <div class="col-md-4 mb-3">
                <div class="card shadow-sm border-0 h-100">
                    <div class="card-body">
                        <div class="d-flex justify-content-between">
                            <span class="badge bg-${badgeColor} mb-2">${item.type}</span>
                            <span class="badge border text-dark small">Status: ${item.status}</span>
                        </div>
                        <h5 class="card-title mt-2 fw-bold">${item.title}</h5>
                        <p class="card-text text-muted small">${item.description}</p>
                    </div>
                </div>
            </div>`;
    });
});

// --- 2. COMPLAINTS MODULE ---
document.getElementById('complaintForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const category = document.getElementById('compCategory').value;
    const desc = document.getElementById('compDesc').value;

    try {
        await addDoc(collection(db, "complaints"), {
            category,
            description: desc,
            status: "Submitted",
            timestamp: new Date()
        });
        alert("Complaint filed successfully!");
        e.target.reset();
    } catch (e) {
        alert("Error: " + e.message);
    }
});

// --- 3. VOLUNTEER MODULE ---
window.registerVolunteer = async () => {
    const name = document.getElementById('vName').value;
    const skill = document.getElementById('vSkill').value;

    if(!name || !skill) {
        alert("Please fill name and skills!");
        return;a
    }

    // Confirmation Alert as requested
    const confirmMsg = confirm("Confirm register?");
    
    if (confirmMsg) {
        try {
            await addDoc(collection(db, "volunteers"), {
                name,
                skill,
                timestamp: new Date()
            });
            alert("Registration Successful! Ha"); 
            document.getElementById('vName').value = "";
            document.getElementById('vSkill').value = "";
        } catch (e) {
            alert("Error: " + e.message);
        }
    }
};