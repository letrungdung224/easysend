#!/usr/bin/env node
// EasySend — send text, images and files between computer and phone via QR.
// Zero dependencies. Run: node server.js  (then open http://localhost:8787)
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const crypto = require('crypto');

const PORT = process.env.PORT || 8787;
const MAX_FILE = 100 * 1024 * 1024; // 100 MB per file
const MAX_TEXT = 200 * 1024;
const ROOM_TTL = 24 * 60 * 60 * 1000;

const rooms = new Map(); // code -> { items: [], clients: Set, created }
const files = new Map(); // id -> item

function newCode() {
  let code;
  do { code = String(crypto.randomInt(100000, 1000000)); } while (rooms.has(code));
  return code;
}
function getRoom(code) {
  if (!/^\d{6}$/.test(code || '')) return null;
  if (!rooms.has(code)) rooms.set(code, { items: [], clients: new Set(), created: Date.now() });
  return rooms.get(code);
}
function publicItem(it) {
  const { data, ...rest } = it;
  return rest;
}
function broadcast(room, item) {
  const payload = `data: ${JSON.stringify(publicItem(item))}\n\n`;
  for (const res of room.clients) { try { res.write(payload); } catch (_) {} }
}
function lanUrls() {
  const urls = [];
  for (const list of Object.values(os.networkInterfaces())) {
    for (const net of list || []) {
      if (net.family === 'IPv4' && !net.internal) urls.push(`http://${net.address}:${PORT}`);
    }
  }
  return urls;
}
function sendJson(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Content-Length': Buffer.byteLength(body) });
  res.end(body);
}
function readBody(req, limit) {
  return new Promise((resolve, reject) => {
    const chunks = []; let size = 0;
    req.on('data', (c) => { size += c.length; if (size > limit) { reject(new Error('too-large')); req.destroy(); } else chunks.push(c); });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

const indexHtml = fs.readFileSync(path.join(__dirname, 'public', 'index.html'));

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const p = url.pathname;
  try {
    if (p === '/' || p === '/index.html') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
      return res.end(indexHtml);
    }
    if (p === '/api/info') return sendJson(res, 200, { lanUrls: lanUrls(), port: PORT });
    if (p === '/api/room' && req.method === 'POST') {
      const code = newCode(); getRoom(code);
      return sendJson(res, 200, { code });
    }
    if (p === '/api/history') {
      const room = getRoom(url.searchParams.get('room'));
      if (!room) return sendJson(res, 400, { error: 'bad-room' });
      return sendJson(res, 200, { items: room.items.map(publicItem) });
    }
    if (p === '/api/events') {
      const room = getRoom(url.searchParams.get('room'));
      if (!room) return sendJson(res, 400, { error: 'bad-room' });
      res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
      res.write(': connected\n\n');
      room.clients.add(res);
      const ping = setInterval(() => { try { res.write(': ping\n\n'); } catch (_) {} }, 25000);
      req.on('close', () => { clearInterval(ping); room.clients.delete(res); });
      return;
    }
    if (p === '/api/message' && req.method === 'POST') {
      const room = getRoom(url.searchParams.get('room'));
      if (!room) return sendJson(res, 400, { error: 'bad-room' });
      const body = JSON.parse((await readBody(req, MAX_TEXT)).toString('utf8'));
      const text = String(body.text || '').trim();
      if (!text) return sendJson(res, 400, { error: 'empty' });
      const item = { id: crypto.randomUUID(), kind: 'text', text, sender: String(body.sender || '').slice(0, 40), ts: Date.now() };
      room.items.push(item); broadcast(room, item);
      return sendJson(res, 200, publicItem(item));
    }
    if (p === '/api/file' && req.method === 'POST') {
      const room = getRoom(url.searchParams.get('room'));
      if (!room) return sendJson(res, 400, { error: 'bad-room' });
      const data = await readBody(req, MAX_FILE);
      if (!data.length) return sendJson(res, 400, { error: 'empty' });
      const item = {
        id: crypto.randomUUID(), kind: 'file',
        name: (url.searchParams.get('name') || 'file').slice(0, 200),
        mime: (url.searchParams.get('type') || 'application/octet-stream').slice(0, 100),
        size: data.length, sender: (url.searchParams.get('sender') || '').slice(0, 40),
        ts: Date.now(), data,
      };
      room.items.push(item); files.set(item.id, item); broadcast(room, item);
      return sendJson(res, 200, publicItem(item));
    }
    if (p.startsWith('/api/file/')) {
      const item = files.get(p.slice('/api/file/'.length));
      if (!item) return sendJson(res, 404, { error: 'not-found' });
      const inline = url.searchParams.get('inline') === '1';
      res.writeHead(200, {
        'Content-Type': item.mime,
        'Content-Length': item.data.length,
        'Content-Disposition': `${inline ? 'inline' : 'attachment'}; filename*=UTF-8''${encodeURIComponent(item.name)}`,
      });
      return res.end(item.data);
    }
    return sendJson(res, 404, { error: 'not-found' });
  } catch (e) {
    if (e.message === 'too-large') return sendJson(res, 413, { error: 'too-large' });
    return sendJson(res, 500, { error: 'server-error' });
  }
});

// Clean up rooms older than 24h (files live in memory only).
setInterval(() => {
  const now = Date.now();
  for (const [code, room] of rooms) {
    if (now - room.created > ROOM_TTL) {
      for (const it of room.items) files.delete(it.id);
      rooms.delete(code);
    }
  }
}, 60 * 60 * 1000).unref();

server.listen(PORT, '0.0.0.0', () => {
  console.log(`EasySend is running:`);
  console.log(`  This computer: http://localhost:${PORT}`);
  for (const u of lanUrls()) console.log(`  Phone (same Wi-Fi): ${u}`);
});
