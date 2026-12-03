# Student Record Management System

A web-based **Student Record Management System** developed using HTML, CSS, and JavaScript. This project implements a **Singly Linked List** to manage student records dynamically and demonstrates various linked list operations through an interactive user interface.

## 1. Objective

The main objective of this project is to develop a Student Record Management System using the concept of a Singly Linked List.

This project aims to:
- Understand the practical implementation of a Singly Linked List.
- Perform insertion, deletion, searching, updating, and reversing operations.
- Store and manage student information dynamically.
- Provide a simple and user-friendly interface.
- Demonstrate how data structures are used in real-world applications.

## 2. Operations Implemented

The following operations are implemented in this project:

| Operation | Description |
|---|---|
| Insert at Head | Adds a new student record at the beginning of the linked list. |
| Insert at Tail | Adds a new student record at the end of the linked list. |
| Delete Head | Removes the first student record. |
| Delete Student | Removes a selected student record. |
| Search Student | Searches for a student using Roll Number or Name. |
| Update Student | Modifies the details of an existing student. |
| Reverse List | Reverses the order of the linked list. |
| Clear All | Removes all student records. |
| Display Records | Displays all student details in a table. |

## 3. Time Complexity

The time complexity of different linked list operations is given below:

| Operation | Time Complexity |
|---|---|
| Insert at Head | O(1) |
| Insert at Tail | O(n) |
| Delete Head | O(1) |
| Delete Student | O(n) |
| Search Student | O(n) |
| Update Student | O(n) |
| Reverse List | O(n) |
| Clear All | O(1) for resetting the head pointer |
| Display Records | O(n) |

**Note:** The complexity assumes a singly linked list without a maintained tail pointer. Searching, updating, and deleting a particular student require traversal of the list.

## 4. Features

- **Student Registration:** Add student details including Roll Number, Name, Department, and CGPA.
- **Dynamic Linked List:** Student records are maintained using a Singly Linked List.
- **Multiple Insertion Options:** Insert records at the beginning or end.
- **Deletion:** Delete student records from the list.
- **Search Functionality:** Search students by Roll Number or Name.
- **Update Records:** Edit existing student information.
- **Reverse Functionality:** Reverse the entire linked list.
- **Clear All Records:** Remove all stored student records.
- **Linked List Visualization:** Visually represents nodes and their next pointers.
- **Node Counter:** Displays the total number of student records.
- **Responsive Design:** Supports different screen sizes.
- **Interactive Messages:** Displays status messages for different operations.

## 5. Data Storage Using Local Storage

This project uses the browser's **Local Storage** to preserve student records.

- Student records are stored in the browser's Local Storage.
- Data is converted into JSON format using `JSON.stringify()`.
- Stored data is retrieved using `JSON.parse()`.
- Records remain available even after refreshing or reopening the browser.
- Changes made to student records are saved in Local Storage.

**Note:** Local Storage stores data in the user's browser and does not require a separate database server.

## 6. Technology Used

| Technology | Purpose |
|---|---|
| HTML5 | Creates the structure of the web application. |
| CSS3 | Provides styling, layout, and responsive design. |
| JavaScript | Implements linked list operations and application functionality. |
| Singly Linked List | Manages student records dynamically. |
| Browser Local Storage | Stores student records persistently. |
| VS Code | Used for writing and editing the code. |
| Git & GitHub | Used for version control and project hosting. |

## 7. Requirements

### Software Requirements

- Operating System: Windows / Linux / macOS
- Code Editor: Visual Studio Code
- Web Browser: Google Chrome / Microsoft Edge / Firefox
- Technologies: HTML, CSS, JavaScript
- Git and GitHub (for version control and hosting)

### Hardware Requirements

- Processor: Intel Core i3 or equivalent
- RAM: Minimum 4 GB
- Storage: Minimum 100 MB free space

## 8. Project Structure

The project contains the following files:

```text
Student-Record-Management-System/
│
├── index.html
│
├── style.css
│
├── script.js
│
└── README.md
```

### File Description

- **index.html:** Contains the structure of the Student Record Management System.
- **style.css:** Contains the styling and responsive layout of the application.
- **script.js:** Contains the Singly Linked List implementation, student record operations, and Local Storage functionality.
- **README.md:** Contains the project documentation and details.

## 9. Advantages

- Easy to use and understand.
- Demonstrates practical implementation of Data Structures.
- Supports dynamic insertion and deletion of records.
- Does not require a separate database server.
- Student records can be maintained without manually modifying the source code.
- Provides a visual representation of linked list operations.
- Helps improve understanding of pointers and node connections.
- Responsive interface makes the application accessible on different devices.

## 10. Conclusion

The Student Record Management System successfully demonstrates the practical implementation of a Singly Linked List using JavaScript.

The project provides various operations such as insertion, deletion, searching, updating, and reversing student records. The use of Local Storage helps maintain data even after refreshing the browser.

Overall, this project helped in understanding the concepts of Data Structures and Algorithms and their practical applications in web development.

## 11. Author

**Name:** Dipsankar Misra

**Department:** Computer Science and Engineering

**College:** Haldia Institute of Technology

**Roll Number:** 25/CSE/131


