import { ImageResponse } from "next/og";

export const alt = "Yashank Garg — Software Engineering & Applied AI";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadFraunces(): Promise<ArrayBuffer | null> {
  try {
    const css = await (
      await fetch("https://fonts.googleapis.com/css2?family=Fraunces:wght@600", {
        // old Safari UA makes Google return TTF, which the renderer needs
        headers: { "User-Agent": "Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_8; de-at) AppleWebKit/533.21.1 (KHTML, like Gecko) Version/5.0.5 Safari/533.21.1" },
        signal: AbortSignal.timeout(4000),
      })
    ).text();
    const m = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/);
    if (!m) return null;
    const res = await fetch(m[1], { signal: AbortSignal.timeout(4000) });
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  const font = await loadFraunces();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center",
          padding: "0 96px", background: "#0B0F17", color: "#F8FAFC", borderLeft: "10px solid #3B82F6",
        }}
      >
        <div style={{ display: "flex", width: 18, height: 18, borderRadius: 9, background: "#3B82F6" }} />
        <div style={{ display: "flex", marginTop: 32, fontSize: 124, fontWeight: 600, letterSpacing: -3, fontFamily: "Fraunces" }}>
          Yashank Garg
        </div>
        <div style={{ display: "flex", marginTop: 20, fontSize: 36, color: "#94A3B8" }}>
          MTech CSE @ IIT Mandi · Software Engineering &amp; Applied AI
        </div>
      </div>
    ),
    {
      ...size,
      fonts: font ? [{ name: "Fraunces", data: font, weight: 600, style: "normal" as const }] : undefined,
    }
  );
}