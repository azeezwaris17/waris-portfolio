import { describe, expect, it } from "vitest";
import { escapeHtml, singleLine } from "@/lib/html";

describe("escapeHtml", () => {
  it("escapes the characters used for HTML injection", () => {
    expect(escapeHtml(`<script>alert("x")</script>`)).toBe(
      "&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;",
    );
  });

  it("escapes ampersands first so entities are not double-decoded", () => {
    expect(escapeHtml("a & b < c")).toBe("a &amp; b &lt; c");
    expect(escapeHtml("&lt;")).toBe("&amp;lt;");
  });

  it("escapes single quotes", () => {
    expect(escapeHtml("it's")).toBe("it&#39;s");
  });

  it("leaves plain text unchanged", () => {
    expect(escapeHtml("Hello, Waris 123")).toBe("Hello, Waris 123");
  });
});

describe("singleLine", () => {
  it("removes CR/LF so values cannot inject email headers", () => {
    expect(singleLine("Name\r\nBcc: attacker@example.com")).toBe("Name Bcc: attacker@example.com");
  });

  it("trims surrounding whitespace", () => {
    expect(singleLine("  hello  ")).toBe("hello");
  });
});
