import type {
  EmployeesResponse,
  AttendanceResponse,
  Employee,
  CreateEmployeeInput,
  MarkAttendanceInput,
  ApiError,
  Stats,
} from "./types";

/** Base URL for API: backend directly on server, proxy on client */
function getApiBase(): string {
  if (typeof window === "undefined") {
    const url = process.env.API_URL;
    if (!url) throw new Error("API_URL is not configured");
    return url.replace(/\/$/, "");
  }
  return ""; // client: use same-origin proxy
}

/** API path prefix: /api for direct backend, /api/hrms for proxy */
function getApiPrefix(): string {
  return typeof window === "undefined" ? "/api" : "/api/hrms";
}

function getUrl(path: string): string {
  const base = getApiBase();
  const prefix = getApiPrefix();
  return `${base}${prefix}/${path}`.replace(/([^:]\/)\/+/g, "$1");
}

type NextFetchConfig = { next?: { revalidate?: number } };

export type FetchOptions = RequestInit &
  NextFetchConfig & { revalidate?: number };

async function apiFetch<T>(path: string, options: FetchOptions = {}): Promise<T> {
  const { revalidate, next, ...init } = options;
  const url = getUrl(path);

  const fetchOptions: RequestInit & NextFetchConfig = {
    ...init,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...init.headers,
    },
  };

  if (typeof window === "undefined") {
    if (revalidate !== undefined) {
      fetchOptions.next = { revalidate };
    } else if (next) {
      fetchOptions.next = next;
    }
  }

  let res: Response;
  try {
    res = await fetch(url, fetchOptions);
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Request failed";
    const cause = err instanceof Error ? err.cause : null;
    const code = (cause as { code?: string })?.code ?? (err as { code?: string })?.code;
    const isRefused = code === "ECONNREFUSED" || msg.includes("ECONNREFUSED");
    throw new Error(
      isRefused
        ? "Service temporarily unavailable. Please try again later."
        : msg
    );
  }

  if (!res.ok) {
    let detail = res.statusText;
    try {
      const err: ApiError = await res.json();
      detail = err.detail ?? detail;
    } catch {
      // ignore
    }
    throw new Error(detail);
  }

  if (res.status === 204) return undefined as T;
  return res.json();
}

export async function getEmployees(
  options?: { revalidate?: number }
): Promise<EmployeesResponse> {
  return apiFetch<EmployeesResponse>("employees", {
    revalidate: options?.revalidate,
  });
}

export async function getStats(
  options?: { revalidate?: number }
): Promise<Stats> {
  return apiFetch<Stats>("stats", {
    revalidate: options?.revalidate,
  });
}

export async function createEmployee(
  input: CreateEmployeeInput
): Promise<Employee> {
  return apiFetch<Employee>("employees", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function deleteEmployee(employeeId: string): Promise<void> {
  return apiFetch<void>(`employees/${encodeURIComponent(employeeId)}`, {
    method: "DELETE",
  });
}

export async function getAttendance(
  employeeId: string,
  options?: { revalidate?: number }
): Promise<AttendanceResponse> {
  return apiFetch<AttendanceResponse>(
    `employees/${encodeURIComponent(employeeId)}/attendance`,
    { revalidate: options?.revalidate }
  );
}

export async function markAttendance(
  input: MarkAttendanceInput
): Promise<AttendanceResponse["attendance"][number]> {
  return apiFetch<AttendanceResponse["attendance"][number]>("attendance", {
    method: "POST",
    body: JSON.stringify(input),
  });
}
