# Plan 03 — Commercial and legal readiness

Owns: COMM-01 through COMM-12.

## Goal

The site must not take money, or look ready to take money, until a buyer can form a contract, get a refund, see who the seller is, and learn how personal data is handled.

Keep `saleOpen` false until this plan and Wave 0 of [01-implementation-order.md](01-implementation-order.md) are done.

## Issues and repairs

### COMM-01 — No commercial offer

**Repair:** Keep `/pricing` closed until a real offer exists. When sale opens, publish price, what is included, payment plans, and employer invoice. Do not redirect `/pricing` home with no explanation.

### COMM-02 and COMM-03 — Missing legal pages

**Repair:** Add `/terms`, `/privacy`, `/cookies`, `/refunds`, `/contact`, and a seller identity block: legal name, address, support email. Sign-up must require acceptance of terms and privacy. Cookie notice before setting `fde-guest`.

### COMM-04 — False guest-privacy claim

**Now:** Copy says a guest place stays in this browser. Middleware sets a one-year cookie. The server stores progress in Neon.

**Repair:** Say that a guest place is stored on the server and keyed by a browser cookie. Losing the cookie loses the place.

### COMM-05 — No deletion or export

**Repair:** Add account settings with export and delete. Deletion must clear account, guest row, work files, card history, and sessions. Add a guest-row cleanup job.

### COMM-06 — No proof or instructor

**Repair:** Do not invent testimonials. Either name a real instructor with a field record, or stop implying a taught academy. Add FAQ for prerequisites, Python, time, refunds, and hosted limits.

### COMM-07 — Age ungated

**Repair:** Require an 18+ statement at sign-up, or a documented age rule.

### COMM-08 — Missing notices

**Repair:** Put site-wide notices on home, Story, and rehearsal start: fictional client, not legal advice, not medical advice, not a real patient record.

### COMM-09 — Reset mail branded as Al-Waha

**Repair:** Brand recovery mail as the product, not the fictional client.

### COMM-10 — Ungated completion page

**Repair:** `/simulation/complete` must check twenty passes. Keep the sentence that this is not a certificate until a real credential exists.

### COMM-11 — Sale flags disagree

**Repair:** One sale flag, read by UI. Remove leftover “enrollment closed until checkout” lecture copy.

### COMM-12 — Missing site identity

**Repair:** Add favicon, Open Graph image, and a real document title.

## Acceptance

- `/terms`, `/privacy`, `/cookies`, `/refunds`, and `/contact` exist and are linked from the footer.
- Sign-up cannot complete without accepting terms.
- Guest copy matches server storage.
- A signed-in learner can export and delete the account.
- Sale stays closed until Wave 0 blockers are done.
- Completion page is unreachable without twenty passes.

## Out of scope

Do not open checkout in this plan unless Wave 0 runtime, assessment, and security plans are done.
