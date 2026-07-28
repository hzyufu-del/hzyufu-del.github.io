import { access, cp, mkdir, rm, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

await access("dist/server/index.js");
const { default: vinextHandler } = await import("../dist/server/index.js");
const staticPages = [
  {
    pathname: "/",
    outputPath: "dist/client/index.html",
  },
  {
    pathname: "/projects/audio-test-management-platform",
    outputPath: "dist/client/projects/audio-test-management-platform/index.html",
  },
];

for (const page of staticPages) {
  const renderedPage = await vinextHandler(
    new Request(new URL(page.pathname, "http://localhost")),
  );

  if (!renderedPage.ok) {
    throw new Error(`Could not prerender ${page.pathname}: ${renderedPage.status}`);
  }

  await mkdir(dirname(page.outputPath), { recursive: true });
  await writeFile(page.outputPath, await renderedPage.text());
}

await rm("dist/server", { recursive: true, force: true });
await mkdir("dist/server", { recursive: true });
await writeFile(
  "dist/server/index.js",
  `export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    const url = new URL(request.url);
    const fallbackPathByRoute = {
      "/": "/index.html",
      "/projects/audio-test-management-platform": "/projects/audio-test-management-platform/index.html",
      "/projects/audio-test-management-platform/": "/projects/audio-test-management-platform/index.html",
    };
    const fallbackPath = fallbackPathByRoute[url.pathname];

    if (response.status === 404 && request.method === "GET" && fallbackPath) {
      return env.ASSETS.fetch(new Request(new URL(fallbackPath, url), request));
    }

    return response;
  },
};
`,
);
await rm("dist/.openai", { recursive: true, force: true });
await cp(".openai", "dist/.openai", { recursive: true });
await access("dist/.openai/hosting.json");
