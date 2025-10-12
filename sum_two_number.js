// Define a ListNode class to represent nodes in the linked list
class ListNode {
    constructor(val = 0, next = null) {
        this.val = val;
        this.next = next;
    }
}

function addTwoNumbers(l1, l2) {
    let dummyHead = new ListNode(0); // Dummy head for the result linked list
    let current = dummyHead;
    let carry = 0; // To store carry-over digits

    while (l1 !== null || l2 !== null || carry > 0) {
        let sum = carry;

        if (l1 !== null) {
            sum += l1.val;
            l1 = l1.next;
        }

        if (l2 !== null) {
            sum += l2.val;
            l2 = l2.next;
        }

        carry = Math.floor(sum / 10); // Calculate the carry-over
        current.next = new ListNode(sum % 10); // Create a new node for the current digit
        current = current.next; // Move to the next node in the result list
    }

    return dummyHead.next; // Return the head of the result list (skipping the dummy head)
}

// Example Usage:
// Representing numbers as linked lists (e.g., 342 + 465 = 807)
// Number 1: 2 -> 4 -> 3 (represents 342)
const l1 = new ListNode(2, new ListNode(4, new ListNode(3)));
// Number 2: 5 -> 6 -> 4 (represents 465)
const l2 = new ListNode(5, new ListNode(6, new ListNode(4)));

const result = addTwoNumbers(l1, l2);

// To print the result (8 -> 0 -> 7)
let temp = result;
let output = [];
while (temp !== null) {
    output.push(temp.val);
    temp = temp.next;
}
console.log(output.join(' -> ')); // Output: 7 -> 0 -> 8 (since we add from least significant digit)
