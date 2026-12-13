const form = document.getElementById("itemForm");
const table = document.getElementById("itemTable");

let items = [];

// READ - Load all items
async function loadItems() {
    const response = await fetch("/api/items");
    items = await response.json();

    displayItems();
    updateDashboard();
}

// Display records
function displayItems() {
    table.textContent = "";

    const search = document.getElementById("search").value.toLowerCase();
    const filter = document.getElementById("filter").value;

    items.forEach(function (item) {

        if (!item.item_name.toLowerCase().includes(search)) {
            return;
        }

        if (filter !== "All" && item.status !== filter) {
            return;
        }

        const row = document.createElement("tr");

        const values = [
            item.id,
            item.item_name,
            item.description,
            item.location,
            item.reported_by,
            item.status
        ];

        values.forEach(function (value) {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        // Action buttons
        const actions = document.createElement("td");

        const edit = document.createElement("button");
        edit.textContent = "Edit";
        edit.className = "edit";
        edit.onclick = function () {
            editItem(item);
        };

        const remove = document.createElement("button");
        remove.textContent = "Delete";
        remove.className = "delete";
        remove.onclick = function () {
            deleteItem(item.id);
        };

        actions.append(edit, remove);
        row.appendChild(actions);
        table.appendChild(row);
    });
}

// CREATE and UPDATE
form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const id = document.getElementById("itemId").value;

    const data = {
        item_name: document.getElementById("itemName").value,
        description: document.getElementById("description").value,
        location: document.getElementById("location").value,
        reported_by: document.getElementById("reportedBy").value,
        status: document.getElementById("status").value
    };

    const url = id ? "/api/items/" + id : "/api/items";
    const method = id ? "PATCH" : "POST";

    const response = await fetch(url, {
        method: method,
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        alert("Unable to save item");
        return;
    }

    form.reset();
    loadItems();
});

// Fill form for editing
function editItem(item) {
    document.getElementById("itemId").value = item.id;
    document.getElementById("itemName").value = item.item_name;
    document.getElementById("description").value = item.description;
    document.getElementById("location").value = item.location;
    document.getElementById("reportedBy").value = item.reported_by;
    document.getElementById("status").value = item.status;

    document.getElementById("formTitle").textContent = "Edit Item";
    form.scrollIntoView({ behavior: "smooth" });
}

// DELETE - Remove an item
async function deleteItem(id) {
    if (!confirm("Delete this item?")) {
        return;
    }

    const response = await fetch("/api/items/" + id, {
        method: "DELETE"
    });

    if (!response.ok) {
        alert("Unable to delete item");
        return;
    }

    form.reset();
    loadItems();
}

// Dashboard counts
function updateDashboard() {
    document.getElementById("totalCount").textContent = items.length;

    document.getElementById("lostCount").textContent =
        items.filter(item => item.status === "Lost").length;

    document.getElementById("foundCount").textContent =
        items.filter(item => item.status === "Found").length;

    document.getElementById("recoveredCount").textContent =
        items.filter(item => item.status === "Recovered").length;
}

// Reset edit mode
form.addEventListener("reset", function () {
    document.getElementById("itemId").value = "";
    document.getElementById("formTitle").textContent = "Report an Item";
});

// Search and filter
document.getElementById("search").addEventListener("input", displayItems);
document.getElementById("filter").addEventListener("change", displayItems);

// Initial loading
loadItems();