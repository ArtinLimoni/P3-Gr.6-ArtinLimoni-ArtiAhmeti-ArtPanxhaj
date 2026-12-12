// Llogari lokale (demo): fjalëkalimi ruhet vetëm si hash PBKDF2 me salt
import { useState } from "react";

async function hash(pass, salt) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(pass), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: enc.encode(salt), iterations: 100000 }, key, 256);
  return Array.from(new Uint8Array(bits), (b) => b.toString(16).padStart(2, "0")).join("");
}
const makeAuth = async (user, pass) => {
  const salt = crypto.randomUUID();
  return { user, salt, hash: await hash(pass, salt) };
};
const Field = ({ label, value, set, type = "password" }) => (
  <label>{label}<input type={type} value={value} onChange={(e) => set(e.target.value)} autoComplete={type === "password" ? (label.toLowerCase().includes("përsërite") || label.toLowerCase().includes("ri") ? "new-password" : "current-password") : "username"} required /></label>
);
