export interface RunResult {
  output: string[];
  errors: string[];
  success: boolean;
}

// Mock document for DOM-related missions
function createMockDocument() {
  const elements: Record<string, Record<string, unknown>> = {};

  function getOrCreateElement(selector: string) {
    if (!elements[selector]) {
      elements[selector] = {
        textContent: "",
        innerHTML: "",
        value: "",
        style: { display: "" },
        className: "",
        src: "",
        alt: "",
        classList: {
          add: () => {},
          remove: () => {},
          toggle: () => {},
          contains: () => false,
        },
        addEventListener: () => {},
        appendChild: () => {},
        removeChild: () => {},
        setAttribute: () => {},
        getAttribute: () => "",
      };
    }
    return elements[selector];
  }

  return {
    querySelector: (selector: string) => getOrCreateElement(selector),
    querySelectorAll: () => [],
    getElementById: (id: string) => getOrCreateElement(`#${id}`),
    createElement: (tag: string) => getOrCreateElement(`__created_${tag}_${Date.now()}`),
    body: getOrCreateElement("body"),
  };
}

// Mock fetch for API missions
function createMockFetch() {
  const mockData: Record<string, unknown> = {
    "https://jsonplaceholder.typicode.com/users/1": {
      id: 1, name: "Leanne Graham", username: "Bret",
      email: "Sincere@april.biz", phone: "1-770-736-8031",
    },
    "https://jsonplaceholder.typicode.com/users/2": {
      id: 2, name: "Ervin Howell", username: "Antonette",
      email: "Shanna@melissa.tv",
    },
  };

  // Generate mock posts
  const mockPosts = Array.from({ length: 20 }, (_, i) => ({
    userId: 1, id: i + 1,
    title: `Post title ${i + 1}`,
    body: `This is the body of post ${i + 1}. It contains some sample text for testing purposes.`,
  }));

  return async (url: string) => {
    // Simulate network delay
    await new Promise((r) => setTimeout(r, 50));

    let data: unknown;

    if (url.includes("/posts") && !url.includes("/posts/")) {
      data = mockPosts;
    } else if (url.includes("/users/")) {
      const id = url.split("/users/")[1];
      data = mockData[url] || { id: Number(id), name: `User ${id}`, email: `user${id}@test.com` };
    } else if (url.includes("/invalid") || url.includes("/error")) {
      return {
        ok: false, status: 404,
        json: async () => ({ error: "Not found" }),
        text: async () => "Not found",
      };
    } else {
      data = { message: "Mock response", url };
    }

    return {
      ok: true, status: 200,
      json: async () => data,
      text: async () => JSON.stringify(data),
    };
  };
}

// Mock supabase client for database missions
function createMockSupabase() {
  const mockData = [
    { id: 1, title: "Dragon Quest", description: "Slay the dragon", xp: 500, status: "active", user_id: 1 },
    { id: 2, title: "Goblin Hunt", description: "Clear the goblins", xp: 150, status: "active", user_id: 1 },
    { id: 3, title: "Herb Gathering", description: "Collect herbs", xp: 50, status: "completed", user_id: 2 },
  ];

  function createQueryBuilder(tableName: string) {
    let result: unknown[] = [...mockData];
    const builder: Record<string, unknown> = {
      select: () => builder,
      insert: () => builder,
      update: () => builder,
      delete: () => builder,
      eq: () => builder,
      single: () => Promise.resolve({ data: result[0] || null, error: null }),
      order: () => builder,
      limit: () => builder,
      then: (resolve: (value: { data: unknown[]; error: null }) => void) =>
        resolve({ data: result, error: null }),
    };
    // Make it thenable (so await works)
    (builder as Record<string, unknown>).__tableName = tableName;
    return builder;
  }

  return {
    from: (table: string) => createQueryBuilder(table),
    auth: {
      signUp: async () => ({ data: { user: { id: "mock-id", email: "test@test.com" } }, error: null }),
      signInWithPassword: async () => ({
        data: { user: { id: "mock-id", email: "test@test.com" }, session: { access_token: "mock" } },
        error: null,
      }),
      signOut: async () => ({ error: null }),
      getSession: async () => ({
        data: { session: { user: { id: "mock-id", email: "test@test.com" } } },
      }),
      getUser: async () => ({
        data: { user: { id: "mock-id", email: "test@test.com" } },
      }),
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
    },
  };
}

export async function runCode(code: string): Promise<RunResult> {
  const output: string[] = [];
  const errors: string[] = [];

  // Custom console that captures output
  const mockConsole = {
    log: (...args: unknown[]) => {
      output.push(args.map((a) => (typeof a === "object" ? JSON.stringify(a, null, 2) : String(a))).join(" "));
    },
    error: (...args: unknown[]) => {
      errors.push(args.map((a) => (typeof a === "object" ? JSON.stringify(a, null, 2) : String(a))).join(" "));
    },
    warn: (...args: unknown[]) => {
      output.push("⚠ " + args.map((a) => (typeof a === "object" ? JSON.stringify(a, null, 2) : String(a))).join(" "));
    },
    info: (...args: unknown[]) => {
      output.push(args.map((a) => (typeof a === "object" ? JSON.stringify(a, null, 2) : String(a))).join(" "));
    },
    time: () => {},
    timeEnd: () => {},
  };

  const mockDocument = createMockDocument();
  const mockFetch = createMockFetch();
  const mockSupabase = createMockSupabase();

  // Clean up code: remove import statements (they won't work in sandbox)
  let cleanedCode = code
    .replace(/^import\s+.*?;?\s*$/gm, "// (import removed for sandbox)")
    .replace(/^export\s+(default\s+)?/gm, "")
    .replace(/module\.exports\s*=\s*.*?;?\s*$/gm, "// (export removed for sandbox)");

  // For SQL missions, just validate the syntax structure
  if (isSQLCode(code)) {
    return validateSQL(code);
  }

  try {
    // Wrap in async IIFE to support await
    const wrappedCode = `
      return (async () => {
        ${cleanedCode}
      })();
    `;

    const fn = new Function(
      "console",
      "document",
      "fetch",
      "window",
      "navigator",
      "supabase",
      "createClient",
      "process",
      "require",
      "fs",
      "path",
      "performance",
      wrappedCode
    );

    // Mock process.env
    const mockProcess = {
      env: {
        SUPABASE_URL: "https://example.supabase.co",
        SUPABASE_ANON_KEY: "mock-anon-key-1234567890",
        APP_NAME: "Dev Quest",
        NODE_ENV: "development",
        NEXT_PUBLIC_APP_URL: "http://localhost:3000",
        npm_package_version: "1.0.0",
      },
      cwd: () => "/mock/project",
      uptime: () => 12345,
    };

    const mockFs = {
      existsSync: () => true,
      readFileSync: () => "mock file content",
    };

    const mockPath = {
      join: (...args: string[]) => args.join("/"),
      resolve: (...args: string[]) => args.join("/"),
    };

    const mockPerformance = {
      now: () => Date.now(),
    };

    const mockWindow = {
      location: { href: "http://localhost:3000/dashboard" },
      addEventListener: () => {},
    };

    const mockNavigator = {
      userAgent: "Mozilla/5.0 (Dev Quest Sandbox)",
    };

    await fn(
      mockConsole,
      mockDocument,
      mockFetch,
      mockWindow,
      mockNavigator,
      mockSupabase,
      () => mockSupabase, // createClient
      mockProcess,
      () => ({}), // require
      mockFs,
      mockPath,
      mockPerformance
    );

    return { output, errors, success: errors.length === 0 };
  } catch (e: unknown) {
    const errorMsg = e instanceof Error ? e.message : String(e);
    errors.push(errorMsg);
    return { output, errors, success: false };
  }
}

function isSQLCode(code: string): boolean {
  const sqlKeywords = /^\s*(SELECT|INSERT|UPDATE|DELETE|CREATE|ALTER|DROP|--)/im;
  const jsKeywords = /\b(function|const|let|var|import|async|await|return)\b/;
  return sqlKeywords.test(code) && !jsKeywords.test(code);
}

function validateSQL(code: string): RunResult {
  const output: string[] = [];
  const errors: string[] = [];

  const statements = code
    .split(";")
    .map((s) => s.replace(/--.*$/gm, "").trim())
    .filter((s) => s.length > 0);

  for (const stmt of statements) {
    const upper = stmt.toUpperCase();

    if (upper.startsWith("SELECT")) {
      if (!upper.includes("FROM")) {
        errors.push(`SQL Error: SELECT statement missing FROM clause: "${stmt.substring(0, 40)}..."`);
      } else {
        output.push(`✓ SELECT query valid: ${stmt.substring(0, 60)}...`);
      }
    } else if (upper.startsWith("INSERT")) {
      if (!upper.includes("INTO") || !upper.includes("VALUES")) {
        errors.push(`SQL Error: INSERT statement needs INTO and VALUES: "${stmt.substring(0, 40)}..."`);
      } else {
        output.push(`✓ INSERT statement valid: ${stmt.substring(0, 60)}...`);
      }
    } else if (upper.startsWith("UPDATE")) {
      if (!upper.includes("SET")) {
        errors.push(`SQL Error: UPDATE statement missing SET clause: "${stmt.substring(0, 40)}..."`);
      } else if (!upper.includes("WHERE")) {
        errors.push(`⚠ WARNING: UPDATE without WHERE will affect ALL rows! "${stmt.substring(0, 40)}..."`);
      } else {
        output.push(`✓ UPDATE statement valid: ${stmt.substring(0, 60)}...`);
      }
    } else if (upper.startsWith("DELETE")) {
      if (!upper.includes("FROM")) {
        errors.push(`SQL Error: DELETE statement missing FROM: "${stmt.substring(0, 40)}..."`);
      } else if (!upper.includes("WHERE")) {
        errors.push(`⚠ WARNING: DELETE without WHERE will delete ALL rows! "${stmt.substring(0, 40)}..."`);
      } else {
        output.push(`✓ DELETE statement valid: ${stmt.substring(0, 60)}...`);
      }
    }
  }

  if (statements.length === 0) {
    errors.push("No SQL statements found. Write your queries and end each with a semicolon (;)");
  }

  return { output, errors, success: errors.length === 0 };
}
