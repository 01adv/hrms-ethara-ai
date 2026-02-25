import { NextRequest, NextResponse } from "next/server";

const API_URL = process.env.API_URL;

const ALLOWED_METHODS = ["GET", "POST", "PUT", "PATCH", "DELETE"] as const;

type RouteContext = { params: Promise<{ path: string[] }> };

export async function GET(
  _request: NextRequest,
  context: RouteContext
) {
  return proxy("GET", _request, context);
}

export async function POST(
  request: NextRequest,
  context: RouteContext
) {
  return proxy("POST", request, context);
}

export async function PUT(
  request: NextRequest,
  context: RouteContext
) {
  return proxy("PUT", request, context);
}

export async function PATCH(
  request: NextRequest,
  context: RouteContext
) {
  return proxy("PATCH", request, context);
}

export async function DELETE(
  request: NextRequest,
  context: RouteContext
) {
  return proxy("DELETE", request, context);
}

async function proxy(
  method: (typeof ALLOWED_METHODS)[number],
  request: NextRequest,
  context: RouteContext
) {
  if (!API_URL) {
    return NextResponse.json(
      { detail: "API URL not configured" },
      { status: 503 }
    );
  }

  const { path } = await context.params;
  const pathStr = path.join("/");
  const targetUrl = `${API_URL.replace(/\/$/, "")}/api/${pathStr}`;

  const headers = new Headers();
  const contentType = request.headers.get("content-type");
  if (contentType) headers.set("Content-Type", contentType);
  headers.set("Accept", "application/json");

  let body: string | undefined;
  if (["POST", "PUT", "PATCH"].includes(method)) {
    try {
      body = await request.text();
    } catch {
      // no body
    }
  }

  try {
    const res = await fetch(targetUrl, {
      method,
      headers: body ? headers : undefined,
      body: body || undefined,
    });

    const text = await res.text();
    let responseBody: string | null = text;

    if (res.status !== 204 && text) {
      try {
        responseBody = JSON.stringify(JSON.parse(text));
      } catch {
        responseBody = text;
      }
    } else if (res.status === 204) {
      responseBody = null;
    }

    const resHeaders = new Headers();
    const contentType = res.headers.get("content-type");
    if (contentType) resHeaders.set("Content-Type", contentType);

    return new NextResponse(responseBody, {
      status: res.status,
      statusText: res.statusText,
      headers: resHeaders,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Backend unreachable";
    return NextResponse.json(
      { detail: message },
      { status: 502 }
    );
  }
}
