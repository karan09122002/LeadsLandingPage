// Lead data array
const leads = [
    {
        Name: "Ambika Tiwari",
        Phone: "+91 988 065 2089",
        Email: "ambikatiwari@gmail.com",
        WhatsNum: "9898989898",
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
        Purpose: "Visit Purpose Test",
        Broker: "Testing Broker Name",
        Locality: "Mhow Naka",
        Area: "1500 sqft",
        Stage: "Lead",
        LeadNo: "LD123456",
        LeadDate: "2025-09-03",
        SharedBy: "Sales Team",
        CreatedBy: "Admin",
        Remark2: "Needs site visit",
        Project: "Skyline Towers"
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
        const row = document.createElement('tr');

        row.innerHTML = `
    <td><input type="checkbox" class="lead-checkbox" data-index="${index}"></td>
    <td>${lead.Name}</td>
    <td>
        <div class="contact d-flex justify-content-center align-items-center gap-3 p-0">
            <div class="phone" id="phone">
                <i class="fa-solid fa-phone"></i>
            </div>
            <div class="email" id="email">
                <i class="fa-solid fa-envelope"></i>
            </div>
            <div class="whatsapp" data-number="${lead.whatsNum}" data-index="${index}">
                <i class="fa-brands fa-whatsapp text-success"></i>
            </div>
        </div>
    </td>
    <td>${lead.InterestedIn}</td>
    <td>${lead.Budget}</td>
    <td>${lead.AssignedTo}</td>
    <td><span class="priority-${lead.LastStatus}">${capitalizeFirstLetter(lead.LastStatus)}</span></td>
    <td>${lead.AssignedTo}</td>
    <td class="text-center action-icons">
        <i class="bi bi-star" onclick="toggleFavorite(${index})"></i>
        <i class="bi bi-three-dots-vertical dotsE" onclick="showActions(${index})"></i>
    </td>
`;


        leadList.appendChild(row);
    });
}

// Handle favorite toggle
function toggleFavorite(index) {
    alert(`Toggling favorite for lead: ${leads[index].Name}`);
}

// dots = document.querySelector('.dotsE');
// dots.addEventListener('click', () => {
//     dots.classList.add('rotate-90');
// }
// );




// Handle 3-dot menu click
function showActions(index) {

    const extend = document.querySelector('.extend');
    if (extend) {
        extend.classList.toggle('dispNone');
        console.log(`Showing actions for: ${leads[index].Name}`);

        // You can populate the extended details here later
    }

    const lead = leads[index];



    // Fill text content
    document.querySelector('.NameDetails').textContent = lead.Name;
    document.querySelectorAll('.addressDetails').forEach(el => el.textContent = lead.Address);
    document.querySelector('.stateDetails').textContent = lead.State;
    document.querySelector('.cityDetails').textContent = lead.City;
    document.querySelector('.remark1').textContent = lead.Remark1;
    document.querySelector('.description').textContent = lead.Description;
    document.querySelector('.leadNo').textContent = lead.LeadNo;
    document.querySelector('.leadDate').textContent = lead.LeadDate;
    document.querySelector('.sharedBy').textContent = lead.SharedBy;
    document.querySelector('.createdBy').textContent = lead.CreatedBy;
    document.querySelector('.remark2').textContent = lead.Remark2;
    document.querySelector('.project').textContent = lead.Project;

    // Optional: update static content like purpose, broker, locality, etc.
    document.querySelector('.owner h6').textContent = lead.Purpose;
    document.querySelector('.created h6').textContent = lead.Broker;
    document.querySelector('.country h6').textContent = lead.Locality;
    document.querySelector('.companyName h6').textContent = lead.Area;
    document.querySelector('.Status h6').textContent = lead.Stage;


}

// Add lead on button click
document.getElementById('add-lead').addEventListener('click', () => {
    const newLead = {
        Name: "New Lead",
        phone: "+91 999 999 9999",
        email: "newlead@example.com",
        whatsNum: "9876543210",
        InterestedIn: "newlead@example.com",
        Budget: "New Company",
        AssignedTo: "New City",
        LastStatus: "neutral",
        Source: "Website"
    };

    leads.push(newLead);
    renderLeads();
});

// Select all checkboxes
document.getElementById('select-all').addEventListener('change', (e) => {
    const checkboxes = document.querySelectorAll('.lead-checkbox');
    checkboxes.forEach(checkbox => {
        checkbox.checked = e.target.checked;
    });
});

function attachWhatsAppHandlers() {
    const whatsappIcons = document.querySelectorAll('.whatsapp');

    whatsappIcons.forEach(icon => {
        icon.addEventListener('click', () => {
            const number = icon.getAttribute('data-number');
            const index = icon.getAttribute('data-index');
            const message = encodeURIComponent(`Hey, shared by ${index}`);
            const whatsappUrl = `https://api.whatsapp.com/send?phone=${number}&text=${message}`;
            window.open(whatsappUrl, '_blank');
        });
    });
}


// Initial render
renderLeads();
attachWhatsAppHandlers();
