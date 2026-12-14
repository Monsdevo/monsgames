import { test } from "node:test";
import { strict as assert } from "node:assert";
import { access, readFile } from "node:fs/promises";
import worker from "../scripts/worker.mjs";

test("both Fiverr URLs resolve internally and retain the section anchor", async () => {
  for (const path of ["/fiverr", "/fiverr/", "/fiverr#app-store", "/fiverr#modifications"]) {
    const request = new Request("https://monsgames.net" + path);
    const result = await worker.fetch(request, { ASSETS: { fetch(asset) {
      const url = new URL(asset.url);
      assert.equal(url.pathname, "/fiverr/index.html");
      assert.equal(url.hash, new URL(request.url).hash);
      return new Response("portfolio");
    } } });
    assert.equal(result.status, 200);
    assert.equal(result.headers.get("location"), null);
  }
});

test("only the isolated route references the new media and service links", async () => {
  const root = new URL("../dist/client/", import.meta.url);
  for (const file of ["index.html", "personal.css", "portfolio.js", "arkive.html", "arkive-privacypolicy.html", "arkive-support.html",
    "bad-haunts.html", "privacy.html", "privacy-policy.html"]) {
    assert.doesNotMatch(await readFile(new URL(file, root), "utf8"), /fiverr|\bmonsdev\b/i);
  }
  const html = await readFile(new URL("fiverr/index.html", root), "utf8");
  assert.match(html, /<video controls playsinline preload="none"[^>]*><\/video>/);
  assert.doesNotMatch(html, /<source|<video[^>]+(?:src=|autoplay)|<iframe/i);
  assert.equal((html.match(/muted loop playsinline/g) || []).length, 2);
  for (const clip of ["review-loop.webm", "garage-loop.webm"]) {
    await access(new URL("fiverr/" + clip, root));
  }
  for (const file of ["app-store", "modifications"]) {
    assert.ok(html.includes('id="' + file + '"'));
    assert.ok(html.includes('data-file="' + file + '"'));
    await access(new URL("fiverr/" + file + ".mp4", root));
  }
  assert.deepEqual([...html.matchAll(/href="(https:\/\/www\.fiverr\.com\/[^"]+)"/g)].map(match => match[1]), [
    "https://www.fiverr.com/monsdev/fix-your-app-store-rejection-and-get-your-ios-app-approved",
    "https://www.fiverr.com/monsdev/reverse-engineer-and-modify-closed-source-software-or-games"
  ]);
});

test("GoatCounter counts both Fiverr links independently, including repeated clicks", async () => {
  const html = await readFile(new URL("../dist/client/fiverr/index.html", import.meta.url), "utf8");
  assert.equal(html.split('data-goatcounter="https://monsdev.goatcounter.com/count"').length, 2);
  assert.equal(html.split('src="https://gc.zgo.at/count.js"').length, 2);
  const tracked = [...html.matchAll(/<a\b[^>]*data-goatcounter-click="([^"]+)"[^>]*>/g)];
  assert.deepEqual(tracked.map(match => match[1]), ["app-store-gig-click", "modification-gig-click"]);
  for (const [link] of tracked) {
    assert.match(link, /data-goatcounter-no-session="1"/);
    assert.match(link, /href="https:\/\/www\.fiverr\.com\/monsdev\//);
  }
});
