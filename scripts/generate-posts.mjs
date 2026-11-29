import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const POST_COUNT = 10000;
const PAGE_SIZE = 50;
const contentDir = fileURLToPath(new URL("../src/content/posts/", import.meta.url));

const categories = [
  "archive",
  "benchmarks",
  "builds",
  "cache",
  "deployments",
  "images",
  "logs",
  "network",
  "release-notes",
  "routing",
  "storage",
  "tests",
];
const tags = ["alpha", "beta", "gamma", "delta", "epsilon", "zeta"];

function padded(value, width = 4) {
  return String(value).padStart(width, "0");
}

function dateFor(index) {
  const start = Date.UTC(2024, 0, 1);
  return new Date(start + (index % 366) * 86400000).toISOString().slice(0, 10);
}

function postFor(index) {
  const id = `post-${padded(index)}`;
  const title = `Dummy Post ${padded(index)}`;
  const category = categories[index % categories.length];
  const author = `author-${padded(((index * 7) % 24) + 1, 2)}`;
  const firstTag = tags[index % tags.length];
  const secondTag = tags[(index * 5 + 2) % tags.length];
  const published = dateFor(index);

  return `---
title: "${title}"
category: "${category}"
tags: ["${firstTag}", "${secondTag}"]
author: "${author}"
published: ${published}
---

# ${title}

This is generated content for ${category}. It exists to give the static build
a realistic number of pages and files.

The post number is ${index}. The category is ${category}, the author is
${author}, and the tags are ${firstTag} and ${secondTag}.

Build output for this post is one HTML file at /posts/${id}. The index pages
hold ${PAGE_SIZE} posts each, so this post appears on index page
${Math.ceil(index / PAGE_SIZE)}.
`;
}

await mkdir(contentDir, { recursive: true });

for (let index = 1; index <= POST_COUNT; index += 1) {
  await writeFile(`${contentDir}post-${padded(index)}.md`, postFor(index));
  if (index % 500 === 0 || index === POST_COUNT) {
    console.log(`Wrote ${index}/${POST_COUNT} posts`);
  }
}

console.log(`Index pages: ${Math.ceil(POST_COUNT / PAGE_SIZE)}`);
