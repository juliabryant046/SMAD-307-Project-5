let customItems = [];
document.getElementById("createListBtn").addEventListener("click", function() {
    let items = [
        "Toothbrush",
        "Toothpaste",
        "Shampoo",
        "Phone charger",
        "Travel documents",
        "Underwear",
        "Socks",
        "Pajamas",
        "Everyday outfits",
        "Comfortable shoes"
    ];

    if (document.getElementById("beach").checked) {
        items.push("Swimsuit", "Sunscreen", "Sunglasses", "Beach towel");
    }

    if (document.getElementById("hiking").checked) {
        items.push("Hiking shoes", "Water bottle", "Backpack");
    }

    if (document.getElementById("sightseeing").checked) {
        items.push("Walking shoes", "Camera");
    }

    if (document.getElementById("business").checked) {
        items.push("Business clothes", "Laptop", "Notebook");
    }

    if (document.getElementById("formal").checked) {
        items.push("Formal outfit", "Dress shoes");
    }

    if (document.getElementById("relaxing").checked) {
        items.push("Comfortable clothes", "Book");
    }
   items.push(...customItems); 
    let destination = document.getElementById("destination").value;
let tripType = document.getElementById("tripType").value;
let departure = new Date(document.getElementById("departure").value);
let returnDate = new Date(document.getElementById("return").value);
if (!document.getElementById("departure").value || !document.getElementById("return").value) {
    alert("Please enter both your departure and return dates.");
    return;
}
if (returnDate <= departure) {
    alert("Your return date must be after your departure date.");
    return;
}
let tripLength = Math.ceil((returnDate - departure) / (1000 * 60 * 60 * 24));
items[5] = tripLength + " pairs of underwear";
items[6] = tripLength + " pairs of socks";
items[8] = tripLength + " everyday outfits";

    let packingItems = document.getElementById("packingItems");
    packingItems.innerHTML = "";

    let categories = {
    "Clothing": ["Underwear", "Socks", "Pajamas", "Everyday outfits", "Business clothes", "Formal outfit", "Comfortable clothes"],
    "Toiletries": ["Toothbrush", "Toothpaste", "Shampoo", "Sunscreen"],
    "Electronics": ["Phone charger", "Laptop", "Camera"],
    "Travel Essentials": ["Travel documents", "Notebook", "Book"],
    "Shoes & Accessories": ["Comfortable shoes", "Hiking shoes", "Walking shoes", "Dress shoes", "Sunglasses"],
        "Activities": ["Swimsuit", "Beach towel", "Water bottle", "Backpack"],
    "Other Items": customItems
};
let categoryIcons = {
    "Clothing": "bi bi-bag",
    "Toiletries": "bi bi-droplet",
    "Electronics": "bi bi-laptop",
    "Travel Essentials": "bi bi-journal-text",
    "Shoes & Accessories": "bi bi-sunglasses",
    "Activities": "bi bi-compass",
    "Other Items": "bi bi-plus-circle"
};
for (let category in categories) {
   let categoryItems = items.filter(item =>
    categories[category].some(categoryItem =>
       item.toLowerCase().endsWith(categoryItem.toLowerCase())
));

    if (categoryItems.length > 0) {
       packingItems.innerHTML += `
    <h4 class="mt-3">
        <i class="${categoryIcons[category]}"></i>
        ${category}
    </h4>
`;

        categoryItems.forEach(function(item) {
            packingItems.innerHTML += `
                <li class="list-group-item">
                    <input type="checkbox" class="form-check-input me-2">
                    ${item}
                </li>
            `;
        });
    }
}
let checkboxes = packingItems.querySelectorAll('input[type="checkbox"]');
let progressBar = document.getElementById("packingProgress");
function savePackingList() {
    let checkedItems = Array.from(checkboxes).map(function(checkbox) {
        return checkbox.checked;
    });

    let savedList = {
        items: packingItems.innerHTML,
        summary: document.getElementById("tripSummary").textContent,
        checked: checkedItems
    };

    localStorage.setItem("packingHelperList", JSON.stringify(savedList));
}
function updateProgress() {
    let checkedItems = packingItems.querySelectorAll('input[type="checkbox"]:checked').length;
    let percentage = Math.round((checkedItems / checkboxes.length) * 100);

    progressBar.style.width = percentage + "%";
    progressBar.textContent = percentage + "%";
    progressBar.setAttribute("aria-valuenow", percentage);
}

checkboxes.forEach(function(checkbox) {
    checkbox.addEventListener("change", function() {
        updateProgress();
        savePackingList();
    });
});

updateProgress();
savePackingList();

    document.getElementById("packingList").classList.remove("d-none");

});
window.addEventListener("load", function() {
    let savedList = localStorage.getItem("packingHelperList");

    if (savedList) {
        let data = JSON.parse(savedList);

        document.getElementById("packingItems").innerHTML = data.items;
        document.getElementById("tripSummary").textContent = data.summary;

        document.getElementById("destination").value = data.destination || "";
        document.getElementById("departure").value = data.departure || "";
        document.getElementById("return").value = data.returnDate || "";
        document.getElementById("tripType").value = data.tripType || "";

        document.getElementById("packingList").classList.remove("d-none");

        let checkboxes = document.querySelectorAll("#packingItems input[type='checkbox']");
        let progressBar = document.getElementById("packingProgress");

        checkboxes.forEach(function(checkbox, index) {
            checkbox.checked = data.checked[index] || false;

            checkbox.addEventListener("change", function() {
                let checkedItems = document.querySelectorAll("#packingItems input[type='checkbox']:checked").length;
                let percentage = Math.round((checkedItems / checkboxes.length) * 100);

                progressBar.style.width = percentage + "%";
                progressBar.textContent = percentage + "%";
                progressBar.setAttribute("aria-valuenow", percentage);

                data.checked = Array.from(checkboxes).map(function(box) {
                    return box.checked;
                });

                localStorage.setItem("packingHelperList", JSON.stringify(data));
            });
        });

        let checkedItems = document.querySelectorAll("#packingItems input[type='checkbox']:checked").length;
        let percentage = Math.round((checkedItems / checkboxes.length) * 100);

        progressBar.style.width = percentage + "%";
        progressBar.textContent = percentage + "%";
        progressBar.setAttribute("aria-valuenow", percentage);
    }
});
document.getElementById("newTripBtn").addEventListener("click", function() {

    localStorage.removeItem("packingHelperList");

    document.getElementById("destination").value = "";
    document.getElementById("departure").value = "";
    document.getElementById("return").value = "";
    document.getElementById("tripType").value = "";

    let activities = ["beach", "sightseeing", "hiking", "business", "formal", "relaxing"];

    activities.forEach(function(activity) {
        document.getElementById(activity).checked = false;
    });

    document.getElementById("packingList").classList.add("d-none");

    document.getElementById("packingProgress").style.width = "0%";
    document.getElementById("packingProgress").textContent = "0%";

});

document.getElementById("addPackingItemBtn").addEventListener("click", function() {

    let newItem = document.getElementById("newPackingItem").value.trim();
    let selectedCategory = document.getElementById("newItemCategory").value;

    if (newItem === "") {
        alert("Please enter an item first.");
        return;
    }

    let packingItems = document.getElementById("packingItems");

    let headings = packingItems.querySelectorAll("h4");
    let categoryHeading = null;

    headings.forEach(function(heading) {
        if (heading.textContent.trim().includes(selectedCategory)) {
            categoryHeading = heading;
        }
    });

    if (!categoryHeading) {
        packingItems.innerHTML += `
            <h4 class="mt-3">
                <i class="${categoryIcons[selectedCategory]}"></i>
                ${selectedCategory}
            </h4>
        `;

        categoryHeading = packingItems.querySelector("h4:last-of-type");
    }

    let newListItem = document.createElement("li");
    newListItem.className = "list-group-item";

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "form-check-input me-2";

    newListItem.appendChild(checkbox);
    newListItem.appendChild(document.createTextNode(newItem));

    categoryHeading.insertAdjacentElement("afterend", newListItem);

    document.getElementById("newPackingItem").value = "";

    function updateProgress() {
        let checkboxes = packingItems.querySelectorAll('input[type="checkbox"]');
        let checkedItems = packingItems.querySelectorAll('input[type="checkbox"]:checked').length;

        let percentage = Math.round((checkedItems / checkboxes.length) * 100);
        let progressBar = document.getElementById("packingProgress");

        progressBar.style.width = percentage + "%";
        progressBar.textContent = percentage + "%";
        progressBar.setAttribute("aria-valuenow", percentage);
    }

    function saveUpdatedList() {
        let savedList = JSON.parse(localStorage.getItem("packingHelperList"));

        if (!savedList) return;

        savedList.items = packingItems.innerHTML;

        let checkboxes = packingItems.querySelectorAll('input[type="checkbox"]');

        savedList.checked = Array.from(checkboxes).map(function(box) {
            return box.checked;
        });

        localStorage.setItem("packingHelperList", JSON.stringify(savedList));
    }

    checkbox.addEventListener("change", function() {
        updateProgress();
        saveUpdatedList();
    });

    updateProgress();
    saveUpdatedList();

});
// Save and restore travel notes

let travelNotes = document.getElementById("travelNotes");
let saveNotesBtn = document.getElementById("saveNotesBtn");

// Restore previously saved notes
travelNotes.value = localStorage.getItem("packingHelperNotes") || "";

// Save notes when button is clicked
saveNotesBtn.addEventListener("click", function() {
    localStorage.setItem("packingHelperNotes", travelNotes.value);
    alert("Your travel notes have been saved!");
});
// Travel Budget

let expenses = JSON.parse(localStorage.getItem("packingHelperExpenses")) || [];

document.getElementById("addExpenseBtn").addEventListener("click", function() {
    let expenseName = document.getElementById("expenseName").value.trim();
    let expenseAmount = Number(document.getElementById("expenseAmount").value);

    if (expenseName === "" || expenseAmount <= 0) {
        alert("Please enter an expense name and a valid amount.");
        return;
    }

    expenses.push({
        name: expenseName,
        amount: expenseAmount
    });
    localStorage.setItem("packingHelperExpenses", JSON.stringify(expenses));

    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";

    displayExpenses();
    updateBudgetSummary();
});
function updateBudgetSummary() {
    let total = expenses.reduce(function(sum, expense) {
        return sum + expense.amount;
    }, 0);

    let budget = Number(document.getElementById("budgetAmount").value);

    document.getElementById("totalExpenses").textContent = total.toFixed(2);
    document.getElementById("remainingBudget").textContent = (budget - total).toFixed(2);
}

function displayExpenses() {
    let expenseList = document.getElementById("expenseList");
    expenseList.innerHTML = "";

    expenses.forEach(function(expense, index) {
        let li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between align-items-center";

        let expenseText = document.createElement("span");
        expenseText.textContent = expense.name + " - $" + expense.amount.toFixed(2);

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "btn btn-sm btn-outline-danger";

        deleteBtn.addEventListener("click", function() {
            expenses.splice(index, 1);

            localStorage.setItem("packingHelperExpenses", JSON.stringify(expenses));

            displayExpenses();
            updateBudgetSummary();
        });

        li.appendChild(expenseText);
        li.appendChild(deleteBtn);
        expenseList.appendChild(li);
    });
}
window.addEventListener("load", function() {
    document.getElementById("budgetAmount").value =
        localStorage.getItem("packingHelperBudget") || "";

    displayExpenses();
    updateBudgetSummary();
});
document.getElementById("budgetAmount").addEventListener("input", function() {
    localStorage.setItem("packingHelperBudget", this.value);
    updateBudgetSummary();
});
// Know Before You Go Checklist

let beforeYouGoItems = document.querySelectorAll("#beforeYouGoList input[type='checkbox']");

beforeYouGoItems.forEach(function(item) {
    item.checked = localStorage.getItem("beforeYouGo-" + item.id) === "true";

    item.addEventListener("change", function() {
        localStorage.setItem("beforeYouGo-" + item.id, item.checked);
        updateBeforeYouGoProgress();
    });
});
updateBeforeYouGoProgress();
function updateBeforeYouGoProgress() {
    let totalItems = beforeYouGoItems.length;

    let completedItems = document.querySelectorAll(
        "#beforeYouGoList input[type='checkbox']:checked"
    ).length;

    let percentage = Math.round((completedItems / totalItems) * 100);

    document.getElementById("beforeYouGoProgress").style.width = percentage + "%";
    document.getElementById("beforeYouGoProgress").textContent = percentage + "%";

    document.getElementById("beforeYouGoProgressText").textContent =
        completedItems + " of " + totalItems + " completed";
}