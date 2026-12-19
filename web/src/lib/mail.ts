type AccountEmail = {
  to: string;
  subject: string;
  text: string;
};

export async function sendAccountEmail(message: AccountEmail): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!key || !from) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[mail] ${message.subject} -> ${message.to}\n${message.text}`);
      return;
    }
    throw new Error("Password email is not configured.");
  }
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: message.to,
      subject: message.subject,
      text: message.text,
    }),
  });
  if (!response.ok) {
    throw new Error("Could not send the account email.");
  }
}
