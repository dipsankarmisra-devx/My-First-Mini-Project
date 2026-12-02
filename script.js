
// =============================================
// STUDENT RECORD MANAGEMENT SYSTEM
// SINGLY LINKED LIST + LOCAL STORAGE
// =============================================

const STORAGE_KEY = "studentRecords";


// =============================================
// 1. NODE CLASS
// =============================================

class Node {
    constructor(rollNo, name, department, cgpa) {
        this.rollNo = String(rollNo).trim().toUpperCase();
        this.name = name;
        this.department = department;
        this.cgpa = cgpa;
        this.next = null;
    }
}


// =============================================
// 2. SINGLY LINKED LIST CLASS
// =============================================

class SinglyLinkedList {

    constructor() {
        this.head = null;
        this.size = 0;
    }

    // INSERT AT HEAD
    insertAtHead(rollNo, name, department, cgpa) {
        let newNode = new Node(rollNo, name, department, cgpa);

        newNode.next = this.head;
        this.head = newNode;
        this.size++;
    }

    // INSERT AT TAIL
    insertAtTail(rollNo, name, department, cgpa) {
        let newNode = new Node(rollNo, name, department, cgpa);

        if (this.head === null) {
            this.head = newNode;
        } else {
            let current = this.head;

            while (current.next !== null) {
                current = current.next;
            }

            current.next = newNode;
        }

        this.size++;
    }

    // SEARCH NODE
    search(rollNo) {
        let searchRoll = String(rollNo).trim().toUpperCase();
        let current = this.head;

        while (current !== null) {
            if (current.rollNo === searchRoll) {
                return current;
            }

            current = current.next;
        }

        return null;
    }

    // DELETE HEAD
    deleteHead() {
        if (this.head === null) {
            return false;
        }

        this.head = this.head.next;
        this.size--;

        return true;
    }

    // DELETE NODE
    deleteNode(rollNo) {
        let searchRoll = String(rollNo).trim().toUpperCase();

        if (this.head === null) {
            return false;
        }

        if (this.head.rollNo === searchRoll) {
            return this.deleteHead();
        }

        let current = this.head;

        while (
            current.next !== null &&
            current.next.rollNo !== searchRoll
        ) {
            current = current.next;
        }

        if (current.next === null) {
            return false;
        }

        current.next = current.next.next;
        this.size--;

        return true;
    }

    // UPDATE NODE
    update(rollNo, name, department, cgpa) {
        let current = this.search(rollNo);

        if (current === null) {
            return false;
        }

        current.name = name;
        current.department = department;
        current.cgpa = cgpa;

        return true;
    }

    // REVERSE LINKED LIST
    reverse() {
        let previous = null;
        let current = this.head;

        while (current !== null) {
            let nextNode = current.next;

            current.next = previous;
            previous = current;
            current = nextNode;
        }

        this.head = previous;
    }

    // CLEAR ALL NODES
    clear() {
        this.head = null;
        this.size = 0;
    }
}


// =============================================
// 3. CREATE LINKED LIST
// =============================================

const studentList = new SinglyLinkedList();


// =============================================
// 4. LOCAL STORAGE FUNCTIONS
// =============================================

// SAVE LINKED LIST DATA
function saveToLocalStorage() {
    try {
        let students = [];
        let current = studentList.head;

        // Traverse linked list
        while (current !== null) {
            students.push({
                rollNo: current.rollNo,
                name: current.name,
                department: current.department,
                cgpa: current.cgpa
            });

            current = current.next;
        }

        // Convert data into JSON and save
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(students)
        );

    } catch (error) {
        console.error("Error saving data:", error);

        showMessage(
            "Could not save data to Local Storage.",
            "error"
        );
    }
}


// LOAD DATA FROM LOCAL STORAGE
function loadFromLocalStorage() {
    try {
        let savedData = localStorage.getItem(STORAGE_KEY);

        if (savedData === null) {
            return;
        }

        let students = JSON.parse(savedData);

        if (!Array.isArray(students)) {
            throw new Error("Invalid saved student data.");
        }

        // Reconstruct the singly linked list
        students.forEach(function(student) {

            // Convert old numeric roll numbers into strings
            let savedRollNo = String(student.rollNo ?? "")
                .trim()
                .toUpperCase();

            if (
                savedRollNo === "" ||
                typeof student.name !== "string" ||
                student.name.trim() === "" ||
                typeof student.department !== "string" ||
                typeof student.cgpa !== "number" ||
                !Number.isFinite(student.cgpa) ||
                student.cgpa < 0 ||
                student.cgpa > 10
            ) {
                throw new Error("Invalid student record.");
            }

            if (studentList.search(savedRollNo) !== null) {
                throw new Error("Duplicate roll number.");
            }

            studentList.insertAtTail(
                savedRollNo,
                student.name,
                student.department,
                student.cgpa
            );
        });

        // Save in the new string format
        saveToLocalStorage();

    } catch (error) {
        console.error("Error loading data:", error);

        studentList.clear();

        showMessage(
            "Saved data could not be loaded.",
            "error"
        );
    }
}


// =============================================
// 5. HTML ELEMENTS
// =============================================

const form = document.getElementById("studentForm");

const rollNo = document.getElementById("rollNo");
const studentName = document.getElementById("studentName");
const department = document.getElementById("department");
const cgpa = document.getElementById("cgpa");

const insertHeadBtn = document.getElementById("insertHeadBtn");
const insertEndBtn = document.getElementById("insertEndBtn");

const deleteHeadBtn = document.getElementById("deleteHeadBtn");
const reverseListBtn = document.getElementById("reverseListBtn");
const clearListBtn = document.getElementById("clearListBtn");

const updateBtn = document.getElementById("updateBtn");
const cancelEditBtn = document.getElementById("cancelEditBtn");

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const resetSearchBtn = document.getElementById("resetSearchBtn");

const tableBody = document.getElementById("studentTableBody");
const visualizer = document.getElementById("linkedListVisualizer");

const nodeCountBadge = document.getElementById("nodeCountBadge");
const statusMessage = document.getElementById("statusMessage");

let editingRollNo = null;


// =============================================
// 6. STATUS MESSAGE
// =============================================

function showMessage(message, type = "success") {
    statusMessage.textContent = message;
    statusMessage.className = "status-banner " + type;
}


// =============================================
// 7. GET FORM DATA
// =============================================

function getStudentData() {

    // Roll number is stored as a STRING
    let r = rollNo.value.trim().toUpperCase();

    let n = studentName.value.trim();
    let d = department.value;
    let c = Number(cgpa.value);

    if (
        r === "" ||
        n === "" ||
        d === "" ||
        !Number.isFinite(c) ||
        c < 0 ||
        c > 10
    ) {
        showMessage(
            "Please enter valid student details.",
            "error"
        );

        return null;
    }

    return {
        rollNo: r,
        name: n,
        department: d,
        cgpa: c
    };
}


// =============================================
// 8. RESET FORM
// =============================================

function resetForm() {
    form.reset();

    rollNo.disabled = false;
    editingRollNo = null;

    updateBtn.hidden = true;
    cancelEditBtn.hidden = true;

    insertHeadBtn.hidden = false;
    insertEndBtn.hidden = false;
}


// =============================================
// 9. INSERT AT TAIL
// =============================================

form.addEventListener("submit", function(event) {

    event.preventDefault();

    if (editingRollNo !== null) return;

    let data = getStudentData();

    if (data === null) return;

    if (studentList.search(data.rollNo) !== null) {
        showMessage("Roll number already exists!", "error");
        return;
    }

    studentList.insertAtTail(
        data.rollNo,
        data.name,
        data.department,
        data.cgpa
    );

    saveToLocalStorage();
    resetForm();
    renderList();

    showMessage("Student inserted at Tail successfully!");
});


// =============================================
// 10. INSERT AT HEAD
// =============================================

insertHeadBtn.addEventListener("click", function() {

    if (editingRollNo !== null) return;

    let data = getStudentData();

    if (data === null) return;

    if (studentList.search(data.rollNo) !== null) {
        showMessage("Roll number already exists!", "error");
        return;
    }

    studentList.insertAtHead(
        data.rollNo,
        data.name,
        data.department,
        data.cgpa
    );

    saveToLocalStorage();
    resetForm();
    renderList();

    showMessage("Student inserted at Head successfully!");
});


// =============================================
// 11. DELETE HEAD WITH CONFIRMATION
// =============================================

deleteHeadBtn.addEventListener("click", function() {

    if (studentList.head === null) {
        showMessage("Linked List is empty!", "error");
        return;
    }

    // Confirmation popup
    if (!confirm(
        "Are you sure you want to delete the first student record?"
    )) {
        showMessage("Deletion cancelled.", "error");
        return;
    }

    studentList.deleteHead();

    if (editingRollNo !== null) {
        resetForm();
    }

    saveToLocalStorage();
    renderList();

    showMessage("Head node deleted successfully!");
});


// =============================================
// 12. DELETE STUDENT WITH CONFIRMATION
// =============================================

function deleteStudent(r) {

    // Confirmation popup
    if (!confirm(
        "Are you sure you want to delete this student record?"
    )) {
        showMessage("Deletion cancelled.", "error");
        return;
    }

    if (studentList.deleteNode(r)) {

        if (editingRollNo === r) {
            resetForm();
        }

        saveToLocalStorage();
        renderList();

        showMessage("Student deleted successfully!");

    } else {
        showMessage("Student not found!", "error");
    }
}


// =============================================
// 13. EDIT STUDENT
// =============================================

function editStudent(r) {

    let student = studentList.search(r);

    if (student === null) return;

    editingRollNo = student.rollNo;

    rollNo.value = student.rollNo;
    rollNo.disabled = true;

    studentName.value = student.name;
    department.value = student.department;
    cgpa.value = student.cgpa;

    updateBtn.hidden = false;
    cancelEditBtn.hidden = false;

    insertHeadBtn.hidden = true;
    insertEndBtn.hidden = true;

    showMessage("Editing student record.");

    form.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// =============================================
// 14. UPDATE STUDENT
// =============================================

updateBtn.addEventListener("click", function() {

    if (editingRollNo === null) return;

    let data = getStudentData();

    if (data === null) return;

    studentList.update(
        editingRollNo,
        data.name,
        data.department,
        data.cgpa
    );

    saveToLocalStorage();
    resetForm();
    renderList();

    showMessage("Student updated successfully!");
});


// =============================================
// 15. CANCEL EDIT
// =============================================

cancelEditBtn.addEventListener("click", function() {

    resetForm();

    showMessage("Editing cancelled.");
});


// =============================================
// 16. REVERSE LINKED LIST
// =============================================

reverseListBtn.addEventListener("click", function() {

    if (studentList.size < 2) {
        showMessage("At least two nodes are required!", "error");
        return;
    }

    studentList.reverse();

    saveToLocalStorage();
    renderList();

    showMessage("Linked List reversed successfully!");
});


// =============================================
// 17. CLEAR ALL WITH CONFIRMATION
// =============================================

clearListBtn.addEventListener("click", function() {

    if (studentList.head === null) {
        showMessage("Linked List is already empty!", "error");
        return;
    }

    // Confirmation popup
    if (!confirm(
        "Are you sure you want to delete all student records?"
    )) {
        showMessage("Deletion cancelled.", "error");
        return;
    }

    studentList.clear();

    // Remove data from Local Storage
    localStorage.removeItem(STORAGE_KEY);

    resetForm();
    searchInput.value = "";

    renderList();

    showMessage("All records deleted successfully!");
});


// =============================================
// 18. SEARCH STUDENT
// =============================================

function searchStudent() {

    let query = searchInput.value.trim().toLowerCase();

    if (query === "") {
        showMessage("Enter Roll Number or Name!", "error");
        return;
    }

    let results = [];
    let current = studentList.head;

    while (current !== null) {

        if (
            current.rollNo.toLowerCase().includes(query) ||
            current.name.toLowerCase().includes(query)
        ) {
            results.push(current);
        }

        current = current.next;
    }

    renderTable(results);

    if (results.length > 0) {
        showMessage(results.length + " student record(s) found!");
    } else {
        showMessage("No matching student found!", "error");
    }
}

searchBtn.addEventListener("click", searchStudent);

searchInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        event.preventDefault();
        searchStudent();
    }
});


// =============================================
// 19. RESET SEARCH
// =============================================

resetSearchBtn.addEventListener("click", function() {

    searchInput.value = "";

    renderList();

    showMessage("Search reset successfully!");
});


// =============================================
// 20. DISPLAY STUDENT TABLE
// =============================================

function renderTable(results = null) {

    tableBody.replaceChildren();

    let current = studentList.head;
    let index = 1;

    while (current !== null) {

        if (results === null || results.includes(current)) {

            let row = document.createElement("tr");

            let nextPointer = current.next
                ? "Node " + (index + 1)
                : "NULL";

            let values = [
                index,
                current.rollNo,
                current.name,
                current.department,
                current.cgpa.toFixed(2),
                nextPointer
            ];

            values.forEach(function(value) {

                let cell = document.createElement("td");
                cell.textContent = value;

                row.appendChild(cell);
            });

            let actionCell = document.createElement("td");

            let currentRoll = current.rollNo;

            // EDIT BUTTON
            let editButton = document.createElement("button");

            editButton.textContent = "Edit";
            editButton.className = "btn btn-small btn-edit";

            editButton.addEventListener("click", function() {
                editStudent(currentRoll);
            });

            // DELETE BUTTON
            let deleteButton = document.createElement("button");

            deleteButton.textContent = "Delete";
            deleteButton.className = "btn btn-small btn-delete";

            deleteButton.addEventListener("click", function() {
                deleteStudent(currentRoll);
            });

            actionCell.append(editButton, deleteButton);
            row.appendChild(actionCell);

            tableBody.appendChild(row);
        }

        current = current.next;
        index++;
    }

    if (tableBody.children.length === 0) {

        let row = document.createElement("tr");
        let cell = document.createElement("td");

        cell.colSpan = 7;
        cell.textContent = "No student records found.";

        row.appendChild(cell);
        tableBody.appendChild(row);
    }
}


// =============================================
// 21. DISPLAY LINKED LIST VISUALIZER
// =============================================

function renderVisualizer() {

    visualizer.replaceChildren();

    function addElement(className, text) {

        let element = document.createElement("span");

        element.className = className;
        element.textContent = text;

        visualizer.appendChild(element);
    }

    addElement("pointer-box head-box", "HEAD");
    addElement("arrow", "→");

    let current = studentList.head;

    while (current !== null) {

        let node = document.createElement("div");
        node.className = "node-box";

        let data = document.createElement("div");
        data.className = "node-data";

        data.textContent =
            "Roll: " + current.rollNo + "\n" +
            current.name;

        let next = document.createElement("div");
        next.className = "node-next";

        next.textContent = current.next
            ? "NEXT → NODE"
            : "NEXT → NULL";

        node.append(data, next);

        visualizer.appendChild(node);

        addElement("arrow", "→");

        current = current.next;
    }

    addElement("pointer-box null-box", "NULL");
}


// =============================================
// 22. REFRESH DISPLAY
// =============================================

function renderList() {

    renderTable();
    renderVisualizer();

    nodeCountBadge.textContent =
        "Total Nodes: " + studentList.size;
}


// =============================================
// 23. INITIALIZE APPLICATION
// =============================================

// First load saved records
loadFromLocalStorage();

// Then display restored linked list
renderList();

// Show restored record count
if (studentList.size > 0) {
    showMessage(
        studentList.size + " student record restored from Local Storage!"
    );
}
