export type ProjectType = {
  title: string;
  desc: string;
  stack: readonly string[];
  points: readonly string[];
  github: string;
  demo?: string;
};

export const ProjectsData: ProjectType[] = [
  {
    title: "Noted",
    desc: "A personal life-management app: Calendar, Notes/Tasks, Finance, and Dashboard — all interconnected. Runs on your own hardware, single-user, TOTP-only auth.",
    stack: ["Golang", "React", "TypeScript", "SQLite", "Docker", "TailwindCSS", "DaisyUI"] as const,
    points: [
      "Week-view calendar with multi-day events and overlap handling",
      "Markdown notes with bidirectional linking (@[task:ID], @[event:ID], @[note:ID])",
      "Task management with due dates, status, and links to events/notes",
      "Multi-wallet finance with transfers, derived balances, and cursor pagination",
      "TOTP authentication (RFC 6238) with recovery codes, cookie sessions",
      "Backup/restore with verification and restore drills",
    ] as const,
    github: "https://github.com/Aergiaaa/noted",
  },
  {
    title: "SimpC (Simple Compiler)",
    desc: "A simple custom compiler for 'simple' language (.sm) written in C with tokenizer, parser, AST, and code generation targeting x86-64 assembly.",
    stack: ["C", "x86-64 Assembly", "Make"] as const,
    points: [
      "Recursive descent parser with grammar for statements (let, if, while, assign, exit)",
      "Tokenizer with support for identifiers, integers, operators, and keywords",
      "AST representation with nodes for expressions, statements, and scopes",
      "Code generation emitting x86-64 assembly (NASM syntax)",
      "Symbol table with hash map for variable scoping",
      "Arena allocator for efficient memory management during compilation",
    ] as const,
    github: "https://github.com/Aergiaaa/simpc",
  },
  {
    title: "gsh",
    desc: "A simple shell implementation written in Go with pipeline support, command history, and built-in commands.",
    stack: ["Go"] as const,
    points: [
      "Interactive REPL with line editing support",
      "Pipeline support for command chaining with pipes (|)",
      "Persistent command history across sessions (~/.gsh_history)",
      "Built-in commands: echo, type, history, pwd, cd, exit",
      "Tab completion for built-ins and executables in PATH",
      "Configurable history file via HISTFILE environment variable",
    ] as const,
    github: "https://github.com/Aergiaaa/gsh",
  },
] as const;
