// Lead data array
const leads = [
    {
        Name: "Ambika Tiwari",
        Phone: "+91 988 065 2089",
        Email: "ambikatiwari@gmail.com",
        WhatsNum: "919880652089",
        InterestedIn: "Villa",
        Budget: "5 Lacs",
        AssignedTo: "Chandan",
        LastStatus: "high",
        Source: "Housing",

        // Extended Info
        Profession: "Architect",
        Address: "123, Mhow Naka",
        State: "Madhya Pradesh",
        City: "Indore",
        Remark1: "Interested in 3 BHK",
        Description: "Looking for a 3BHK near Mhow",
        Purpose: "Residential Purchase",
        Broker: "Testing Broker Name",
        Locality: "Mhow Naka",
        Area: "1500 sqft",
        Stage: "Lead",
        LeadNo: "LD123456",
        LeadDate: "2025-09-03",
        SharedBy: "Sales Team",
        CreatedBy: "Admin",
        Remark2: "Needs site visit",
        Project: "Skyline Towers",
        isFavorite: false
    },
    {
        Name: "Rajesh Kumar",
        Phone: "+91 987 654 3210",
        Email: "rajeshkumar@example.com",
        WhatsNum: "919876543210",
        InterestedIn: "Apartment",
        Budget: "8 Lacs",
        AssignedTo: "Sales Team",
        LastStatus: "neutral",
        Source: "Website",
        Profession: "Software Engineer",
        Address: "456, MG Road",
        State: "Karnataka",
        City: "Bangalore",
        Remark1: "Looking for 2 BHK",
        Description: "Wants apartment near tech park",
        Purpose: "Investment",
        Broker: "ABC Realty",
        Locality: "Whitefield",
        Area: "1200 sqft",
        Stage: "Prospect",
        LeadNo: "LD123457",
        LeadDate: "2025-09-04",
        SharedBy: "Online Form",
        CreatedBy: "System",
        Remark2: "Follow up next week",
        Project: "TechHub Residences",
        isFavorite: true
    }
];

// Capitalize first letter of status
function capitalizeFirstLetter(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Render leads in the table
function renderLeads() {
    const leadList = document.getElementById('lead-list');
    leadList.innerHTML = '';

    leads.forEach((lead, index) => {
        const statusClass = `priority-${lead.LastStatus}`;
        const statusText = capitalizeFirstLetter(lead.LastStatus);

        const row = document.createElement('tr');
        row.setAttribute('data-index', index);

        row.innerHTML = `
            <td><input type="checkbox" class="lead-checkbox" data-index="${index}"></td>
            <td>${lead.Name}</td>
            <td>
                <div class="contact-icons">
                    <span class="contact-icon" data-number="${lead.Phone}">
                        <i class="fa-solid fa-phone"></i>
                    </span>
                    <span class="contact-icon" data-email="${lead.Email}">
                        <i class="fa-solid fa-envelope"></i>
                    </span>
                    <span class="contact-icon" data-number="${lead.WhatsNum}">
                        <i class="fa-brands fa-whatsapp text-success"></i>
                    </span>
                </div>
            </td>
            <td>${lead.InterestedIn}</td>
            <td>${lead.Budget}</td>
            <td>${lead.AssignedTo}</td>
            <td><span class="${statusClass}">${statusText}</span></td>
            <td>${lead.Source}</td>
            <td class="text-center action-icons">
                <i class="bi ${lead.isFavorite ? 'bi-star-fill text-warning' : 'bi-star'}" onclick="toggleFavorite(${index})"></i>
                <i class="bi bi-three-dots-vertical dotsE" onclick="toggleLeadDetails(${index})"></i>
            </td>
        `;

        leadList.appendChild(row);
    });

    // Attach event handlers to contact icons
    attachContactHandlers();
}

// Toggle favorite status
function toggleFavorite(index) {
    leads[index].isFavorite = !leads[index].isFavorite;
    renderLeads();

    // Show notification
    const action = leads[index].isFavorite ? 'added to' : 'removed from';
    showNotification(`${leads[index].Name} ${action} favorites`);
}

// Toggle lead details - FIXED VERSION
function toggleLeadDetails(index) {
    const row = document.querySelector(`tr[data-index="${index}"]`);
    const nextRow = row.nextElementSibling;

    // Check if details are already shown for this row
    if (nextRow && nextRow.classList.contains('detail-row')) {
        // Details already shown, so remove them
        nextRow.remove();
        return;
    }

    // Remove any existing detail rows for other leads
    const existingDetailRows = document.querySelectorAll('.detail-row');
    existingDetailRows.forEach(row => row.remove());

    // Create detail row
    const detailRow = document.createElement('tr');
    detailRow.className = 'detail-row';
    detailRow.innerHTML = `
        <td colspan="9">
            <div class="detail-content">
                <div class="row">
                    <div class="col-md-6">
                        <h5>Personal Information</h5>
                        <p><strong>Name:</strong> ${leads[index].Name}</p>
                        <p><strong>Profession:</strong> ${leads[index].Profession}</p>
                        <p><strong>Address:</strong> ${leads[index].Address}</p>
                        <p><strong>State:</strong> ${leads[index].State}</p>
                        <p><strong>City:</strong> ${leads[index].City}</p>
                        <p><strong>Remark:</strong> ${leads[index].Remark1}</p>
                        <p><strong>Description:</strong> ${leads[index].Description}</p>
                    </div>
                    <div class="col-md-6">
                        <h5>Contact Information</h5>
                        <p>
                            <strong>Email:</strong> 
                            ${leads[index].Email}
                            <i class="fas fa-copy copy-icon" data-text="${leads[index].Email}"></i>
                        </p>
                        <p>
                            <strong>Phone:</strong> 
                            ${leads[index].Phone}
                            <i class="fas fa-copy copy-icon" data-text="${leads[index].Phone}"></i>
                        </p>
                        <p>
                            <strong>WhatsApp:</strong> 
                            ${leads[index].WhatsNum}
                            <i class="fas fa-copy copy-icon" data-text="${leads[index].WhatsNum}"></i>
                        </p>
                        
                        <h5 class="mt-4">Lead Information</h5>
                        <p><strong>Lead Stage:</strong> ${leads[index].Stage}</p>
                        <p><strong>Lead No.:</strong> ${leads[index].LeadNo}</p>
                        <p><strong>Created On:</strong> ${leads[index].LeadDate}</p>
                        <p><strong>Shared By:</strong> ${leads[index].SharedBy}</p>
                        <p><strong>Created By:</strong> ${leads[index].CreatedBy}</p>
                        <p><strong>Project Interested in:</strong> ${leads[index].Project}</p>
                    </div>
                </div>
                
                <div class="row mt-4">
                    <div class="col-md-3">
                        <p><strong>Purpose</strong></p>
                        <p>${leads[index].Purpose}</p>
                    </div>
                    <div class="col-md-3">
                        <p><strong>Broker</strong></p>
                        <p>${leads[index].Broker}</p>
                    </div>
                    <div class="col-md-3">
                        <p><strong>Locality</strong></p>
                        <p>${leads[index].Locality}</p>
                    </div>
                    <div class="col-md-3">
                        <p><strong>Size/Area</strong></p>
                        <p>${leads[index].Area}</p>
                    </div>
                </div>
                
                <div class="row mt-4">
                    <div class="col">
                        <div class="d-flex flex-wrap">
                            <div class="action-btn" onclick="editLead(${index})">
                                <i class="fas fa-edit me-2"></i> Edit
                            </div>
                            <div class="action-btn" onclick="deleteLead(${index})">
                                <i class="fas fa-trash me-2"></i> Delete
                            </div>
                            <div class="action-btn" onclick="addBooking(${index})">
                                <i class="fas fa-plus me-2"></i> Add Booking
                            </div>
                            <div class="action-btn" onclick="followUp(${index})">
                                <i class="fas fa-comments me-2"></i> Follow Up
                            </div>
                            <div class="action-btn" onclick="showTimeline(${index})">
                                <i class="fas fa-history me-2"></i> Timeline
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </td>
    `;

    // Insert the detail row after the clicked row
    row.parentNode.insertBefore(detailRow, row.nextSibling);

    // Attach copy handlers
    attachCopyHandlers();
}

// Attach contact handlers (phone, email, WhatsApp)
function attachContactHandlers() {
    // Phone click handler
    document.querySelectorAll('.contact-icon .fa-phone').forEach(phone => {
        phone.addEventListener('click', function () {
            const number = this.parentElement.getAttribute('data-number');
            window.open(`tel:${number}`, '_self');
        });
    });

    // Email click handler
    document.querySelectorAll('.contact-icon .fa-envelope').forEach(email => {
        email.addEventListener('click', function () {
            const emailAddr = this.parentElement.getAttribute('data-email');
            window.open(`mailto:${emailAddr}`, '_self');
        });
    });

    // WhatsApp click handler
    document.querySelectorAll('.contact-icon .fa-whatsapp').forEach(whatsapp => {
        whatsapp.addEventListener('click', function () {
            const number = this.parentElement.getAttribute('data-number');
            const message = encodeURIComponent("Hello, I'm interested in your property");
            window.open(`https://api.whatsapp.com/send?phone=${number}&text=${message}`, '_blank');
        });
    });
}

// Attach copy handlers
function attachCopyHandlers() {
    document.querySelectorAll('.copy-icon').forEach(icon => {
        icon.addEventListener('click', function () {
            const text = this.getAttribute('data-text');
            copyToClipboard(text);
            showNotification('Copied to clipboard!');
        });
    });
}

// Copy text to clipboard
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).catch(err => {
        console.error('Failed to copy: ', err);
        // Fallback method
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
    });
}

// Show notification
function showNotification(message) {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.custom-notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'custom-notification alert alert-info';
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 1050;
        min-width: 200px;
    `;
    notification.textContent = message;

    // Add to document
    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Action functions
function editLead(index) {
    alert(`Edit functionality for lead: ${leads[index].Name} would open here.`);
}

function deleteLead(index) {
    if (confirm(`Are you sure you want to delete lead: ${leads[index].Name}?`)) {
        leads.splice(index, 1);
        renderLeads();
        showNotification('Lead deleted successfully!');
    }
}

function addBooking(index) {
    alert(`Add booking for lead: ${leads[index].Name}`);
}

function followUp(index) {
    alert(`Follow up with lead: ${leads[index].Name}`);
}

function showTimeline(index) {
    alert(`Show timeline for lead: ${leads[index].Name}`);
}

// Add lead on button click
document.getElementById('add-lead').addEventListener('click', () => {
    alert('Add lead functionality would open a modal/form in a complete implementation.');
});

// Select all checkboxes
document.getElementById('select-all').addEventListener('change', (e) => {
    const checkboxes = document.querySelectorAll('.lead-checkbox');
    checkboxes.forEach(checkbox => {
        checkbox.checked = e.target.checked;
    });
});

// Initial render
renderLeads();