import proxy from "./proxy.js";

export default function middleware(request) {
  return proxy(request);
}

export const config = {
  matcher: ["/((?!assets/|api/|deliverables/|automation/).*)"],
};
