const readline = require('readline');

class DisjointSet {
  constructor(vertices) {
    this.parent = {};
    this.rank = {};
    for (let v of vertices) {
      this.parent[v] = v;
      this.rank[v] = 0;
    }
  }

  // Find root of an element with path compression
  find(item) {
    if (this.parent[item] === item) {
      return item;
    }
    return this.parent[item] = this.find(this.parent[item]);
  }

  // Union by rank
  union(set1, set2) {
    let root1 = this.find(set1);
    let root2 = this.find(set2);

    if (root1 !== root2) {
      if (this.rank[root1] > this.rank[root2]) {
        this.parent[root2] = root1;
      } else if (this.rank[root1] < this.rank[root2]) {
        this.parent[root1] = root2;
      } else {
        this.parent[root2] = root1;
        this.rank[root1] += 1;
      }
    }
  }
}

function kruskalMST(vertices, edges) {
  let result = [];
  let totalCost = 0;
  let ds = new DisjointSet(vertices);

  // Sort edges based on cost
  edges.sort((a, b) => a.cost - b.cost);

  for (let edge of edges) {
    let root1 = ds.find(edge.src);
    let root2 = ds.find(edge.dest);

    // If including this edge doesn't cause cycle, include it
    if (root1 !== root2) {
      result.push(edge);
      totalCost += edge.cost;
      ds.union(root1, root2);
    }
  }

  return { result, totalCost };
}

// Interactive CLI part
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let vertices = new Set();
let edges = [];

console.log("=== Minimum Spanning Tree Calculator (Kruskal's Algorithm) ===");
console.log("Enter cable connections between computers.");
console.log("Format: <Computer1> <Computer2> <Cost>");
console.log("Example: PC1 PC2 10");
console.log("Type 'done' when you are finished adding edges.\n");

function askForEdge() {
  rl.question('Add edge (or "done"): ', (answer) => {
    if (answer.trim().toLowerCase() === 'done') {
      computeAndDisplayMST();
    } else {
      const parts = answer.trim().split(/\s+/);
      if (parts.length === 3) {
        const src = parts[0];
        const dest = parts[1];
        const cost = parseFloat(parts[2]);

        if (isNaN(cost)) {
          console.log("Invalid cost. Please enter a valid number for the cable cost.");
        } else {
          vertices.add(src);
          vertices.add(dest);
          edges.push({ src, dest, cost });
          console.log(` -> Added: ${src} <-> ${dest} (Cost: ${cost})`);
        }
      } else {
        console.log("Invalid format. Please use: <Computer1> <Computer2> <Cost>");
      }
      askForEdge();
    }
  });
}

function computeAndDisplayMST() {
  if (vertices.size === 0) {
    console.log("No edges were provided. Exiting.");
    rl.close();
    return;
  }

  const { result, totalCost } = kruskalMST(Array.from(vertices), edges);

  console.log("\n--- Minimum Spanning Tree Result ---");
  console.log("Selected Connections:");
  result.forEach(edge => {
    console.log(`  ${edge.src} <-> ${edge.dest} : ${edge.cost}`);
  });
  console.log(`\nTotal Network Cost: ${totalCost}`);
  console.log("------------------------------------\n");

  rl.close();
}

// Start asking user for inputs
askForEdge();
