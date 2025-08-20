const array = [5, 3, 8, 4, 2];

for (let i = 0; i < array.length - 1; i++) {
    let minIndex = i;
    for (let j = i + 1; j < array.length; j++) {
        if (array[j] < array[minIndex]) {
            minIndex = j;
        }
    }
    if (minIndex !== i) {
        let temp = array[i];
        array[i] = array[minIndex];
        array[minIndex] = temp;
    }
}
console.log(array);

/*
    Initialize the array
    The array [5, 3, 8, 4, 2] is defined.

    Outer loop (i)
    This loop goes from the first element to the second-to-last (i = 0 to i = array.length - 2).

    At each step, it assumes the smallest value is at position i.
    Set minIndex
    minIndex is set to i. This variable will track the index of the smallest value found in the unsorted part of the array.

    Inner loop (j)
    This loop starts at i + 1 and goes to the end of the array.

    It compares each element to the current minimum (array[minIndex]).
    If a smaller element is found, minIndex is updated to that index.
    Swap if needed
    After the inner loop, if minIndex is not equal to i, it means a smaller value was found.

    The values at i and minIndex are swapped.
    Repeat
    Steps 2–5 repeat for each position in the array except the last one.

    Print the sorted array
    After sorting, console.log(array) outputs the sorted array.

    Example Walkthrough
    Let’s see how the array changes at each outer loop step:

    Step 1 (i = 0)
    Find min in [5, 3, 8, 4, 2] → min is 2 at index 4
    Swap array[0] and array[4] → [2, 3, 8, 4, 5]

    Step 2 (i = 1)
    Find min in [3, 8, 4, 5] → min is 3 at index 1
    No swap needed

    Step 3 (i = 2)
    Find min in [8, 4, 5] → min is 4 at index 3
    Swap array[2] and array[3] → [2, 3, 4, 8, 5]

    Step 4 (i = 3)
    Find min in [8, 5] → min is 5 at index 4
    Swap array[3] and array[4] → [2, 3, 4, 5, 8]

    Step 5 (i = 4)
    No further steps needed; array is sorted.

    Result:
    [2, 3, 4, 5, 8]

    Start: It begins at j = i + 1, just after the current position i of the outer loop.
    Compare: For each j, it compares array[j] with array[minIndex].
    Update: If array[j] is smaller, it updates minIndex to j.
    Purpose: By the end of the inner loop, minIndex holds the index of the smallest value in the unsorted section.
    Example
    Suppose i = 0, so the unsorted part is [5, 3, 8, 4, 2]:

    Start with minIndex = 0 (array[0] = 5)
    Compare array[1] = 3 → 3 < 5, so minIndex = 1
    Compare array[2] = 8 → 8 > 3, no change
    Compare array[3] = 4 → 4 > 3, no change
    Compare array[4] = 2 → 2 < 3, so minIndex = 4
    After the inner loop, minIndex = 4 (smallest value is 2).
*/