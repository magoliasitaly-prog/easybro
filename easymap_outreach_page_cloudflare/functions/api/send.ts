type Env = {
  RESEND_API_KEY: string;
  ADMIN_PASSWORD: string;
  OUTREACH_REPLY_TO?: string;
};

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const adminToken = request.headers.get("x-admin-token") || "";

  if (!env.ADMIN_PASSWORD || adminToken !== env.ADMIN_PASSWORD) {
    return json({ success: false, error: "Wrong admin password" }, 401);
  }

  if (!env.RESEND_API_KEY) {
    return json({ success: false, error: "Missing RESEND_API_KEY env variable" }, 500);
  }

  let body: any;
  try {
    body = await request.json();
  } catch {
    return json({ success: false, error: "Invalid JSON body" }, 400);
  }

  const to = String(body.to || "").trim().toLowerCase();
  const subject = String(body.subject || "").trim();
  const text = String(body.text || "").trim();

  if (!isEmail(to)) {
    return json({ success: false, error: "Invalid recipient email" }, 400);
  }

  if (!subject || !text) {
    return json({ success: false, error: "Missing subject or email body" }, 400);
  }

  const resendPayload = {
    from: "EasyMap Studio <studio@easymap.uk>",
    to: [to],
    subject,
    text,
    reply_to: [env.OUTREACH_REPLY_TO || "magoliasitaly@gmail.com"],
  };

  const resendResponse = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
      "User-Agent": "EasyMap-Outreach-Page/1.0",
    },
    body: JSON.stringify(resendPayload),
  });

  const resendData = await resendResponse.json().catch(() => ({}));

  if (!resendResponse.ok) {
    return json({
      success: false,
      status: resendResponse.status,
      resend: resendData,
    }, 500);
  }

  return json({
    success: true,
    resend: resendData,
  });
};
