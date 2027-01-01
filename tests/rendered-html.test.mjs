import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import { spawn } from "node:child_process";
import test, { after, before } from "node:test";
import { fileURLToPath } from "node:url";

const projectRoot = new URL("../", import.meta.url);
const host = "127.0.0.1";
const port = 3127;
const baseUrl = `http://${host}:${port}`;
let server;
let serverError = "";

before(async () => {
  const nextCli = fileURLToPath(
    new URL("../node_modules/next/dist/bin/next", import.meta.url),
  );
  server = spawn(
    process.execPath,
    [nextCli, "start", "--hostname", host, "--port", String(port)],
    {
      cwd: fileURLToPath(projectRoot),
      env: { ...process.env, NODE_ENV: "production" },
      stdio: ["ignore", "pipe", "pipe"],
    },
  );
  server.stderr.on("data", (chunk) => {
    serverError += chunk.toString();
  });

  const deadline = Date.now() + 30_000;
  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(
        `Next.js encerrou antes de iniciar (código ${server.exitCode}).\n${serverError}`,
      );
    }
    try {
      const response = await fetch(baseUrl, { redirect: "manual" });
      if (response.ok) return;
    } catch {
      // The server is still starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error("Tempo esgotado ao iniciar o servidor Next.js de teste.");
});

after(() => {
  if (server && server.exitCode === null) server.kill();
});

async function render(path = "/") {
  return fetch(`${baseUrl}${path}`, {
    headers: { accept: "text/html" },
    redirect: "manual",
  });
}

function checkStorefrontLinks(html) {
  const store = "https://adaptaprime.com";
  const links = [...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/gi)];
  assert.ok(links.length > 0);
  for (const [, href] of links) {
    const url = new URL(href, store);
    if (url.origin === store) continue;
    assert.equal(url.origin + url.pathname, "https://wa.me/553175255290");
  }
  assert.doesNotMatch(html, /outra[s]? loja[s]?|Como comparamos os preços|store-reference|store-sources/i);
}

test("renders all four priced offers before scripts run", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  checkStorefrontLinks(html);
  assert.match(html, /<html[^>]*lang="pt-BR"/i);
  assert.match(html, /<title>Distribuidora de Produtos Odontológicos \| Adapta Prime<\/title>/i);
  assert.match(html, /Ofertas em destaque/);
  assert.ok(html.indexOf('id="produtos"') > 0 && html.indexOf('id="produtos"') < html.indexOf('id="ofertas"'));
  assert.match(html, /<video[^>]*playsInline/i);
  assert.match(html, /<source[^>]+vitrine-mobile\.mp4[^>]+media="\(max-width: 700px\)"/);
  assert.ok(html.indexOf("vitrine-mobile.mp4") < html.indexOf("vitrine.mp4"));
  for (const name of ["vitrine-mobile", "vitrine"]) {
    const source = "/media/" + name + ".mp4";
    assert.ok(html.includes(source));
    const file = await readFile(new URL("public" + source, projectRoot));
    assert.equal(file.toString("ascii", 4, 8), "ftyp");
    assert.ok(file.indexOf("moov") > 0 && file.indexOf("moov") < file.indexOf("mdat"));
    const poster = await readFile(new URL(`public/media/${name}.webp`, projectRoot));
    assert.equal(poster.toString("ascii", 8, 12), "WEBP");
  }
  assert.equal(html.match(/aria-label="Adicionar ao carrinho — /g)?.length, 10);
  assert.doesNotMatch(html, /Pedir pelo WhatsApp/i);
  for (const name of ["mini-pilar", "pilar-solda", "ucla", "lumina"]) {
    const src = "/ofertas/" + name + ".webp";
    assert.ok(html.includes('src="' + src + '"'));
    const asset = await render(src);
    assert.equal(asset.status, 200);
    const data = Buffer.from(await asset.arrayBuffer());
    assert.equal(data.toString("ascii", 8, 12), "WEBP");
    assert.ok(data.includes("ALPH"));
  }
  assert.match(html, /Ver catálogo completo/);
  assert.match(html, /Limas Rotatórias/);
  assert.equal((html.match(/data-offer-id="/g) ?? []).length, 4);
  for (const total of ["497,80", "445,00", "695,00", "519,90"]) {
    assert.ok(html.includes(total));
  }
  assert.doesNotMatch(html, /site-light-wave|<model-viewer/);
  assert.match(html, /Dúvidas frequentes/i);
  assert.match(html, /data-whatsapp-cta="true"/i);
  assert.match(html, /data-lead-stage="discovery"/i);
  assert.match(html, /href="https:\/\/wa\.me\/553175255290\?text=/i);
  assert.match(html, /text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20/i);
  assert.match(html, /src="\/brand\/adapta-prime-symbol-mobile\.png"/i);
  assert.doesNotMatch(html, /_next\/image[^\"]*adapta-prime-symbol-mobile/i);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton|Your site is taking shape/i);
  assert.match(html, /Abrir carrinho/);
  for (const [link] of html.matchAll(/<a[^>]*href="https:\/\/wa\.me\/[^>]*>/g)) assert.doesNotMatch(link, /target="_blank"/);
});

test("redirects the legacy contact route straight to WhatsApp", async () => {
  const response = await render("/contato");
  assert.equal(response.status, 307);
  assert.match(
    response.headers.get("location") ?? "",
    /^https:\/\/wa\.me\/553175255290\?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20quero%20falar%20com%20um%20especialista\.$/i,
  );

  const customMessageResponse = await render(
    "/contato?mensagem=Gostaria%20de%20um%20or%C3%A7amento",
  );
  assert.equal(customMessageResponse.status, 307);
  assert.match(
    customMessageResponse.headers.get("location") ?? "",
    /^https:\/\/wa\.me\/553175255290\?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20um%20or%C3%A7amento\.$/i,
  );
});

test("renders catalog and product detail routes", async () => {
  const catalog = await render("/produtos");
  assert.equal(catalog.status, 200);
  const catalogHtml = await catalog.text();
  assert.match(catalogHtml, /Catálogo de produtos/i);
  assert.match(catalogHtml, /Filtrar por categoria/);
  assert.doesNotMatch(catalogHtml, /produtos-hero/);
  assert.match(catalogHtml, /data-lead-stage="category"/i);
  assert.equal(catalogHtml.match(/aria-label="Adicionar ao carrinho — /g)?.length, 25);
  checkStorefrontLinks(catalogHtml);
  assert.match(catalogHtml, /Buscar no catálogo/);
  assert.match(catalogHtml, /Filtrar por linha/);
  assert.match(catalogHtml, /Lumina Bone/);
  assert.match(catalogHtml, /Cicatrizador GM/);
  const photos = [...catalogHtml.matchAll(/<img[^>]*src="(\/(?:products\/white|ofertas)\/[^"]+\.webp)"/g)];
  assert.equal(photos.length, 25);
  assert.equal(new Set(photos.map(([, src]) => src)).size, 25);
  for (const [, src] of photos) {
    const image = await readFile(new URL("public" + src, projectRoot));
    assert.equal(image.toString("ascii", 8, 12), "WEBP");
    assert.ok(image.includes("ALPH"), src);
  }
  await access(new URL("public/products/white/agua.webp", projectRoot));
  assert.equal(catalogHtml.match(/<button[^>]*aria-label="Ver em 3D/g)?.length, 22);
  assert.equal(catalogHtml.match(/aria-roledescription="carrossel"/g)?.length, 25);
  assert.equal(catalogHtml.match(/aria-label="Imagem 3 de 3/g)?.length, 25);
  assert.doesNotMatch(catalogHtml, /<img[^>]+src="\/products\/gallery/);
  for (const [, src] of photos) {
    const id = src.split("/").pop().replace(".webp", "");
    if (id === "lumina") continue;
    const suffixes = ["kit-extrator", "implantes-cm-he", "limas-rotatorias", "mini-pilar-angulado"].includes(id)
      ? [""] : ["", "-base"];
    for (const suffix of suffixes) {
      const file = await readFile(new URL("public/products/gallery/" + id + suffix + ".webp", projectRoot));
      assert.equal(file.toString("ascii", 8, 12), "WEBP");
      assert.ok(file.includes("ALPH"), id);
    }
    if (suffixes.length === 2) {
      const glb = await readFile(new URL("public/models/catalog/" + id + ".glb", projectRoot));
      assert.equal(glb.toString("ascii", 0, 4), "glTF");
      assert.equal(glb.readUInt32LE(8), glb.length);
      assert.ok(glb.length < 750000);
    }
  }
  const munhoes = await (await render("/produtos/munhoes")).text();
  assert.match(munhoes, /\/models\/catalog\/munhoes\.glb/);
  assert.match(munhoes, /\/products\/gallery\/munhoes-base\.webp/);
  const kit = await (await render("/produtos/kit-extrator-de-parafuso")).text();
  assert.match(kit, /\/products\/gallery\/kit-extrator\.webp/);
  assert.match(kit, /Detalhe dos componentes/);
  assert.doesNotMatch(catalogHtml, /<model-viewer/);
  assert.match(catalogHtml, /\/products\/white\/mini-pilar-cm\.webp/i);
  assert.match(catalogHtml, /Implantes CM e HE/i);
  assert.match(catalogHtml, /Singular e Systhex/i);
  assert.doesNotMatch(catalogHtml, /\/products\/featured\/implantes-cm-he\.webp/i);
  assert.match(catalogHtml, /T-Base CM 11,5[^<]{0,3}\+ Parafuso CM/i);
  assert.match(catalogHtml, /\/products\/white\/t-base\.webp/i);
  assert.doesNotMatch(catalogHtml, /\/products\/featured\/t-base-cm-11-5\.webp/i);
  assert.doesNotMatch(catalogHtml, /R\$\s*\d/i);

  const product = await render("/produtos/mini-pilar-cm");
  assert.equal(product.status, 200);
  const html = await product.text();
  assert.match(html, /Mini Pilar CM/i);
  assert.match(html, /Modelo 3D interativo — Mini Pilar CM/i);
  assert.match(html, /\/models\/mini-pilar-reto-fast\.glb/i);
  assert.match(html, /Medidas disponíveis/i);
  assert.match(html, /Cone Morse \(CM\)/i);
  assert.match(html, /0,8[\s\S]{0,80}1,5[\s\S]{0,80}2,5[\s\S]{0,80}3,5[\s\S]{0,80}4,5[\s\S]{0,80}5,5/i);
  assert.match(html, /Adicionar ao carrinho/i);
  assert.match(html, /Compatível com/i);
  assert.match(html, /aria-pressed="false"/i, "medidas são botões de escolha");
  assert.doesNotMatch(html, /R\$|Cotar no WhatsApp|Comprar agora/i);
  assert.match(html, /Envio para todo o Brasil/i);
  assert.match(html, /compatíveis com implantes Neodent/i);
  assert.ok(html.indexOf("<h1") < html.indexOf("product-detail__visual"), "nome do produto vem antes do 3D");
  assert.match(html, /product-detail__sticky[\s\S]{0,1500}Adicionar ao carrinho/i);

  const heProduct = await render("/produtos/mini-pilar-he");
  assert.equal(heProduct.status, 200);
  const heHtml = await heProduct.text();
  assert.match(heHtml, /\/products\/white\/mini-pilar-he\.webp/i);
  assert.match(heHtml, /Ver em 3D/);
  assert.match(heHtml, /\/models\/catalog\/mini-pilar-he\.glb/);
  assert.doesNotMatch(heHtml, /\/models\/mini-pilar-reto-fast\.glb/i);
  assert.match(heHtml, /HE Ø 3,3/i);
  assert.match(heHtml, /HE SF Ø 4,1/i);
  assert.doesNotMatch(heHtml, /5,0/);

  const angledProduct = await render("/produtos/mini-pilar-angulado");
  assert.equal(angledProduct.status, 200);
  const angledHtml = await angledProduct.text();
  assert.match(angledHtml, /17° ou 30°/i);
  assert.match(angledHtml, /Seleção por plataforma NC, RC, RB ou WB/i);
  assert.match(angledHtml, /30° · Ø 3,3 \/ Ø 4,1/);
  assert.doesNotMatch(angledHtml, /5,0/);

  const tBaseHtml = await (await render("/produtos/t-base-cm-11-5-parafuso-cm")).text();
  assert.match(tBaseHtml, /\/products\/white\/t-base\.webp/i);
  const implantsHtml = await (await render("/produtos/implantes-cm-he")).text();
  assert.match(implantsHtml, /Singular e Systhex/i);
  assert.match(implantsHtml, /Imagem ilustrativa/i);
  assert.doesNotMatch(implantsHtml, /\/products\/featured\/implantes-cm-he\.webp/i);

  const missing = await render("/produtos/produto-inexistente");
  assert.equal(missing.status, 404);

  const unpricedItem = await render("/produtos/mini-pilar-he/he-4-1-altura-3-mm");
  assert.equal(unpricedItem.status, 404);
  const feed = await fetch(`${baseUrl}/merchant-feed.tsv`);
  assert.equal(feed.status, 200);
  assert.match(feed.headers.get("content-type") ?? "", /^text\/tab-separated-values/);
  assert.match(await feed.text(), /^id\ttitle\t/);

  const endodonticProduct = await render("/produtos/limas-rotatorias");
  assert.equal(endodonticProduct.status, 200);
  assert.match(await endodonticProduct.text(), /\/models\/limas-meshy-compatible\.glb/i);
});

test("renders the about page and lightweight logo before the viewer starts", async () => {
  const about = await (await render("/sobre")).text();
  assert.match(about, /Sobre a Adapta Prime/);
  assert.match(about, /<img [^>]*src="\/brand\/adapta-prime-symbol-3d\.webp"/);
  assert.match(about, /<model-viewer [^>]*loading="eager"/);
  assert.doesNotMatch(about, /sobre-hero|Preparando logo 3D|adapta-prime-logo-3d-fast/);
  assert.match(about, /href="\/produtos\/mini-pilar-cm"/);
  for (const [file, limit] of [
    ["brand/adapta-prime-symbol-3d.webp", 60_000],
    ["models/adapta-prime-symbol.glb", 250_000],
  ]) {
    const asset = await readFile(new URL("public/" + file, projectRoot));
    assert.ok(asset.length > 0 && asset.length <= limit, file);
  }
});

test("renders campaign pages with the selected offer first", async () => {
  const promo = await (await render("/black-friday")).text();
  checkStorefrontLinks(promo);
  assert.match(promo, /Ofertas da semana/);
  assert.match(promo, /Conferir oferta de UCLA Calcinável/);
  assert.match(promo, /Conferir oferta de Mini Pilar Reto/);
  assert.deepEqual([...promo.matchAll(/data-banner="([^"]+)"/g)].map(m => m[1]),
    ["mini-pilar", "ofertas", "adapta-prime", "catalogo"]);
  assert.equal((promo.match(/data-piece="/g) ?? []).length, 7);
  assert.match(promo, /aria-label="Próximo banner"/);
  for (const name of ["mini-pilar", "ofertas", "adapta-prime", "catalogo"]) {
    for (const suffix of ["", "-mobile"]) {
      const src = "/banners/" + name + suffix + ".webp";
      assert.ok(promo.includes(src));
      assert.equal((await render(src)).status, 200);
    }
  }
  assert.doesNotMatch(promo, /<clipPath|\/black-friday\/[^"]+\.jpg/i);
  assert.match(promo, /data-offer-id="mini-pilar"/);
  for (const id of ["ucla", "mini-pilar", "pilar-solda", "lumina"]) {
    const html = await (await render("/ofertas/" + id + "?utm_source=google&utm_medium=cpc")).text();
    checkStorefrontLinks(html);
    assert.equal(html.match(/data-banner="([^"]+)"/)?.[1], id === "ucla" ? "ofertas" : id);
    assert.equal(html.match(/data-offer-id="([^"]+)"/)?.[1], id);
    assert.equal((html.match(/data-offer-id="/g) ?? []).length, 4);
  }
  assert.equal((await render("/ofertas/inexistente")).status, 404);
});

test("renders indexable category landing pages", async () => {
  const category = await render("/solucoes/componentes-proteticos");
  assert.equal(category.status, 200);

  const html = await category.text();
  assert.match(html, /Componentes Protéticos para Implantodontia/i);
  assert.match(html, /Produtos e soluções em[\s\S]{0,30}Componentes protéticos/i);
  assert.match(html, /Mini Pilar CM/i);
  assert.match(html, /href="\/solucoes\/endodontia"/i);
});

test("keeps the technical SEO surface in place", async () => {
  const [layout, metadata, robots, sitemap] = await Promise.all([
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../lib/metadata.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/robots.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/sitemap.ts", import.meta.url), "utf8"),
  ]);

  assert.match(layout, /max-image-preview/);
  assert.match(layout, /googleSiteVerification/);
  assert.match(metadata, /canonical/);
  assert.match(robots, /sitemap\.xml/);
  assert.match(sitemap, /solucoes\//);
  assert.match(sitemap, /produtos\//);
});

test("serves complete, indexable legal pages and the official brand favicon", async () => {
  for (const path of ["/politica-de-privacidade", "/termos-de-uso"]) {
    const response = await render(path);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.match(html, /<nav[^>]*aria-label="Índice:/);
    assert.match(html, /datetime="2026-10-28"/i);
    assert.match(html, /<meta name="robots" content="index, follow"/);
    assert.match(html, /href="https:\/\/wa\.me\/553175255290/);
    assert.doesNotMatch(html, /Conteúdo jurídico em revisão|Esta página está reservada|noindex/);
    for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) {
      assert.ok(html.includes(`id="${id}"`), `Missing anchor ${id} on ${path}`);
    }
  }
  const home = await (await render()).text();
  // Google Search needs a square favicon sized in multiples of 48px.
  assert.match(home, /<link rel="icon" href="\/favicon\.ico" sizes="48x48"/);
  assert.match(home, /<link rel="icon" href="\/icon-192\.png"[^>]*sizes="192x192"/);
  assert.doesNotMatch(home, /href="\/favicon\.svg"/);
  assert.equal((await render("/favicon.ico")).status, 200);
  const icon = await render("/icon-192.png");
  assert.equal(icon.status, 200);
  assert.match(icon.headers.get("content-type") ?? "", /image\/png/);
  const bytes = Buffer.from(await icon.arrayBuffer());
  assert.equal(bytes.readUInt32BE(16), 192);
  assert.equal(bytes.readUInt32BE(20), 192);
});

test("does not server-load marketing tags, exposes privacy choices and protects CRM indexing", async () => {
  const html = await (await render()).text();
  assert.match(html, /Preferências de cookies/);
  assert.match(html, /<dialog[^>]*aria-labelledby="privacy-preferences-title"/);
  assert.equal((html.match(/role="switch"/g) ?? []).length, 2);
  assert.match(html, /Fechar sem salvar/);
  assert.match(html, /Salvar escolhas/);
  assert.match(html, /manrope-latin-wght-normal\.woff2/);
  const font = await render("/fonts/manrope-latin-wght-normal.woff2");
  assert.equal(font.status, 200);
  assert.equal(Buffer.from(await font.arrayBuffer()).toString("ascii", 0, 4), "wOF2");
  assert.doesNotMatch(html, /<script[^>]+src="https:\/\/www\.googletagmanager\.com/);
  assert.doesNotMatch(html, /<iframe[^>]+src="https:\/\/www\.googletagmanager\.com/);
  assert.doesNotMatch(html, /<(video|source)[^>]+src="https?:/i);
  assert.doesNotMatch(html, /<source[^>]+src="\/media\/brasil-logistica\.mp4"/);
  const crmResponse = await render("/crm");
  const crmHtml = await crmResponse.text();
  if (crmResponse.status === 404) assert.match(crmHtml, /<meta name="robots" content="noindex/);
  else {
    assert.equal(crmResponse.status, 200);
    assert.match(crmHtml, /<meta name="robots" content="noindex, nofollow"/);
    assert.doesNotMatch(crmHtml, /Preferências de cookies/);
  }
  const robots = await (await render("/robots.txt")).text();
  assert.doesNotMatch(robots, /Disallow: \/crm/);
  assert.match(robots, /Disallow: \/api\//);
});

test("removes the temporary starter surface", async () => {
  const [page, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.doesNotMatch(page, /SkeletonPreview|codex-preview/);
  assert.doesNotMatch(layout, /Starter Project|Geist/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  await assert.rejects(access(new URL("app/_sites-preview", projectRoot)));
});
