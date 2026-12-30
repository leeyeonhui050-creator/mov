const GOOGLE_APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwOu6SBgYnY7QyhRVcMcE96hAN7F_IdIWcFx7NASAhXexdZIJh9Ev79lrtwRcac3gZBJQ/exec";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ success: false, message: "POST 요청만 허용됩니다." });
  }

  try {
    const data = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    if (!data || typeof data !== "object") {
      return res.status(400).json({ success: false, message: "신청 데이터가 비어 있습니다." });
    }

    const upstream = await fetch(GOOGLE_APPS_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(data),
      redirect: "follow"
    });

    const responseText = await upstream.text();
    let result;

    try {
      result = JSON.parse(responseText);
    } catch {
      throw new Error("Apps Script가 JSON 응답을 반환하지 않았습니다. 웹 앱 배포 상태와 doPost 실행 기록을 확인해주세요.");
    }

    if (!upstream.ok || result.success !== true) {
      throw new Error(result.message || "신청 정보 저장에 실패했습니다.");
    }

    return res.status(200).json({
      success: true,
      message: result.message || "신청 정보가 저장되었습니다."
    });
  } catch (error) {
    console.error("MOV application proxy error:", error);
    return res.status(502).json({
      success: false,
      message: error.message || "신청 서버와 통신하지 못했습니다."
    });
  }
}
