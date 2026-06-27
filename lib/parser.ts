export type Language =
  | "python"
  | "javascript"
  | "typescript"
  | "java"
  | "cpp"
  | "c"
  | "go"
  | "unknown";

export function detectLanguage(code: string): Language {
  const trimmed = code.trim();

  // Python indicators
  if (
    /def\s+\w+\s*\(/.test(trimmed) ||
    /import\s+\w+/.test(trimmed) ||
    /print\s*\(/.test(trimmed) ||
    /:\s*$/.test(trimmed.split("\n")[0]) ||
    /elif\s+/.test(trimmed) ||
    trimmed.includes("self.")
  ) {
    return "python";
  }

  // Java indicators
  if (
    /public\s+(class|static|void)/.test(trimmed) ||
    /System\.out\.print/.test(trimmed) ||
    /new\s+\w+\s*\(/.test(trimmed) ||
    /import\s+java\./.test(trimmed)
  ) {
    return "java";
  }

  // C++ indicators
  if (
    /#include\s*</.test(trimmed) ||
    /std::/.test(trimmed) ||
    /cout\s*<</.test(trimmed) ||
    /vector</.test(trimmed) ||
    /nullptr/.test(trimmed)
  ) {
    return "cpp";
  }

  // Go indicators
  if (
    /^package\s+\w+/.test(trimmed) ||
    /func\s+\w+\s*\(/.test(trimmed) ||
    /fmt\.Print/.test(trimmed) ||
    /:=/.test(trimmed)
  ) {
    return "go";
  }

  // TypeScript indicators
  if (
    /:\s*(string|number|boolean|void|any|never)\b/.test(trimmed) ||
    /interface\s+\w+/.test(trimmed) ||
    /type\s+\w+\s*=/.test(trimmed) ||
    /<\w+>/.test(trimmed)
  ) {
    return "typescript";
  }

  // JavaScript indicators
  if (
    /const\s+/.test(trimmed) ||
    /let\s+/.test(trimmed) ||
    /=>\s*{/.test(trimmed) ||
    /console\.log/.test(trimmed) ||
    /function\s+\w+/.test(trimmed)
  ) {
    return "javascript";
  }

  // C indicators
  if (
    /printf\s*\(/.test(trimmed) ||
    /scanf\s*\(/.test(trimmed) ||
    /int\s+main\s*\(/.test(trimmed)
  ) {
    return "c";
  }

  return "unknown";
}

export interface CodeLine {
  number: number;
  content: string;
  indent: number;
  type: LineType;
}

export type LineType =
  | "declaration"
  | "assignment"
  | "loop"
  | "condition"
  | "return"
  | "function"
  | "call"
  | "comment"
  | "other";

export function parseLines(code: string): CodeLine[] {
  return code.split("\n").map((line, i) => {
    const trimmed = line.trim();
    const indent = line.length - line.trimStart().length;

    let type: LineType = "other";
    if (trimmed.startsWith("//") || trimmed.startsWith("#") || trimmed.startsWith("/*")) {
      type = "comment";
    } else if (/^(var|let|const|int|string|float|double|bool)\s/.test(trimmed)) {
      type = "declaration";
    } else if (/^(for|while|do)\s*[\(\s]/.test(trimmed)) {
      type = "loop";
    } else if (/^if\s*[\(\s]/.test(trimmed) || /^else/.test(trimmed)) {
      type = "condition";
    } else if (/^return\s/.test(trimmed)) {
      type = "return";
    } else if (/^(def|function|func|void|public|private|protected)\s/.test(trimmed)) {
      type = "function";
    } else if (/\w+\s*=/.test(trimmed)) {
      type = "assignment";
    } else if (/\w+\s*\(/.test(trimmed)) {
      type = "call";
    }

    return { number: i + 1, content: line, indent, type };
  });
}

export function getProblemCategory(text: string): string[] {
  const lower = text.toLowerCase();
  const categories: string[] = [];

  if (/array|subarray|nums|list|index/.test(lower)) categories.push("Array");
  if (/hashmap|hash map|dictionary|frequency|count/.test(lower)) categories.push("HashMap");
  if (/tree|bst|binary tree|root|node|leaf|height/.test(lower)) categories.push("Tree");
  if (/graph|vertex|edge|neighbor|bfs|dfs/.test(lower)) categories.push("Graph");
  if (/dp|dynamic programming|memoiz|tabulation/.test(lower)) categories.push("Dynamic Programming");
  if (/stack|push|pop|lifo/.test(lower)) categories.push("Stack");
  if (/queue|fifo|enqueue|dequeue/.test(lower)) categories.push("Queue");
  if (/sliding window|window size|substring/.test(lower)) categories.push("Sliding Window");
  if (/greedy|interval|activity/.test(lower)) categories.push("Greedy");
  if (/binary search|sorted|mid|lo|hi/.test(lower)) categories.push("Binary Search");
  if (/two pointer|left|right|pointer/.test(lower)) categories.push("Two Pointers");
  if (/linked list|node|next pointer/.test(lower)) categories.push("Linked List");
  if (/string|character|char|palindrome|anagram/.test(lower)) categories.push("String");
  if (/backtrack|permut|combinat|subset/.test(lower)) categories.push("Backtracking");
  if (/heap|priority queue|min|max/.test(lower)) categories.push("Heap");
  if (/trie|prefix|word/.test(lower)) categories.push("Trie");

  return categories.length > 0 ? categories : ["General"];
}
