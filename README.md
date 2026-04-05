=== Minimum Spanning Tree Calculator (Kruskal's Algorithm) ===
Enter cable connections between computers.
Format: <Computer1> <Computer2> <Cost>
Example: PC1 PC2 10
Type 'done' when you are finished adding edges.

Add edge (or "done"):  -> Added: A <-> B (Cost: 4)
Add edge (or "done"):  -> Added: A <-> C (Cost: 2)
Add edge (or "done"):  -> Added: B <-> C (Cost: 5)
Add edge (or "done"):  -> Added: B <-> D (Cost: 10)
Add edge (or "done"):  -> Added: C <-> D (Cost: 3)
Add edge (or "done"): 
--- Minimum Spanning Tree Result ---
Selected Connections:
  A <-> C : 2
  C <-> D : 3
  A <-> B : 4

Total Network Cost: 9
------------------------------------


I have implemented the Minimum Spanning Tree (MST) calculator using Kruskal's Algorithm . I've created an interactive Node.js script that fulfills all the requirements, including the bonus feature for dynamic user input.

Implementation Details

- Algorithm : Kruskal's Algorithm, which sorts all the edges by weight from lowest to highest and incrementally adds them to the tree, ensuring no cycles are formed.
- Cycle Detection : I've implemented a Disjoint Set (Union-Find) data structure with path compression and union by rank to efficiently track connected components and detect cycles.
- Dynamic Input : The script runs interactively in your terminal. You can define the cable connections and their costs line by line, and the program will dynamically discover the nodes (computers).
You can review the implementation here: mst.js .

### How to Run and Test
You can run the script using Node.js directly from your terminal:

```
node mst.js
```
Example Session:

```
=== Minimum Spanning Tree Calculator (Kruskal's Algorithm) ===
Enter cable connections between computers.
Format: <Computer1> <Computer2> <Cost>
Example: PC1 PC2 10
Type 'done' when you are finished adding edges.

Add edge (or "done"): PC1 PC2 15
 -> Added: PC1 <-> PC2 (Cost: 15)
Add edge (or "done"): PC2 PC3 10
 -> Added: PC2 <-> PC3 (Cost: 10)
Add edge (or "done"): PC1 PC3 5
 -> Added: PC1 <-> PC3 (Cost: 5)
Add edge (or "done"): done

--- Minimum Spanning Tree Result ---
Selected Connections:
  PC1 <-> PC3 : 5
  PC2 <-> PC3 : 10

Total Network Cost: 15
------------------------------------
```
### Educational Insight: Why Kruskal's Algorithm?
Kruskal's Algorithm is particularly elegant for sparse networks (networks with relatively few connections compared to the number of computers) because it simply processes edges from cheapest to most expensive. The real magic happens inside the DisjointSet class:

1. find() : Determines which "network group" a computer belongs to.
2. union() : Merges two "network groups" together if a new cable connects them.
If find(ComputerA) equals find(ComputerB) , it means they are already connected through other cables, and adding a direct cable between them would create a loop (cycle). Kruskal's prevents this perfectly.