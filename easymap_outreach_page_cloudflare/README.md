# EasyMap Outreach Page

This is a separate Cloudflare Pages project.

It does NOT touch:
- easymap.uk main website
- your existing Cloudflare Pages project
- DNS
- payment emails
- current Resend setup

## What it does

You open a separate Pages URL, paste a CSV of studios, and click send.

Emails are sent through Resend from:

EasyMap Studio <studio@easymap.uk>

Replies go to:

magoliasitaly@gmail.com

## Deploy without touching EasyMap

1. Create a new GitHub repo, for example:

easymap-outreach-page

2. Upload all files in this folder to that repo.

3. In Cloudflare:

Workers & Pages
→ Create application
→ Pages
→ Connect to Git
→ select the new repo

4. Build settings:

Framework preset: None
Build command: leave empty
Build output directory: public

5. Add environment variables in the new Pages project:

RESEND_API_KEY = your NEW Resend API key
ADMIN_PASSWORD = choose any password
OUTREACH_REPLY_TO = magoliasitaly@gmail.com

6. Deploy.

7. Open the new pages.dev URL.

Example:

https://easymap-outreach-page.pages.dev

8. Enter ADMIN_PASSWORD.

9. Send a test email.

10. Paste CSV and send.

## CSV format

Required:

email,company

Optional:

opening_line

Example:

email,company,opening_line
ask@asmallstudio.co.uk,A Small Studio,I came across your studio while looking at small practices working across architecture and urban projects.

## Important

Do not put your Resend API key in the CSV or in the browser.
The key only goes in Cloudflare environment variables.
