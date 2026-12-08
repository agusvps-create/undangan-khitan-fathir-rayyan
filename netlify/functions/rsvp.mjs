import { getStore } from "@netlify/blobs";

const STORE_NAME = "walimatul-khitan-rsvp";

export default async (req) => {
  const store = getStore({ name: STORE_NAME, consistency: "strong" });

  if (req.method === "GET") {
    try {
      const { blobs } = await store.list({ prefix: "wish-" });
      const items = await Promise.all(
        blobs.map((b) => store.get(b.key, { type: "json", consistency: "strong" }))
      );
      const valid = items
        .filter(Boolean)
        .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

      return new Response(JSON.stringify(valid), {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "no-store"
        }
      });
    } catch (err) {
      return new Response(JSON.stringify({ error: "Gagal membaca data ucapan" }), {
        status: 500,
        headers: { "Content-Type": "application/json" }
      });
    }
  }

  if (req.method === "POST") {
    try {
      const body = await req.json();
      const name = String(body.name || "").trim().slice(0, 100);
      const status = String(body.status || "Hadir").trim().slice(0, 40);
      const guests = Math.max(0, Math.min(20, Number(body.guests || 0)));
      const message = String(body.message || "").trim().slice(0, 500);

      if (!name || !message) {
        return new Response(JSON.stringify({ error: "Nama dan ucapan wajib diisi" }), {
          status: 400,
          headers: { "Content-Type": "application/json" }
        });
      }

      const timestamp = Date.now();
      const key = `wish-${timestamp}-${Math.random().toString(36).slice(2, 7)}`;
      const entry = { id: key, name, status, guests, message, timestamp };

      await store.setJSON(key, entry);

      return new Response(JSON.stringify({ ok: true, entry }), {
        status: 201,
        headers: { "Content-Type": "application/json" }
      });
    } catch (err) {
      return new Response(JSON.stringify({ error: "Gagal menyimpan ucapan" }), {
        status: 500,
        headers: { "Content-Type": "application/json" }
      });
    }
  }

  return new Response("Method Not Allowed", { status: 405 });
};
