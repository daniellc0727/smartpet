// SmartPet email alerts — paste into a new project at script.google.com
// 1) Set your email and a secret word below (use the same secret word in the app).
// 2) Deploy → New deployment → type "Web app" → Execute as: Me → Who has access: Anyone → Deploy.
// 3) Copy the Web app URL into SmartPet → 🔒 Parent area → Settings → Email.
// Emails are sent from your own Gmail (free quota: ~100 emails/day).

const SEND_TO = 'you@example.com';
const SECRET  = 'change-this-secret-word';

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.secret !== SECRET) return ContentService.createTextOutput('denied');
    MailApp.sendEmail({ to: SEND_TO, subject: String(d.subject || 'SmartPet alert').slice(0, 200), body: String(d.body || '') });
    return ContentService.createTextOutput('ok');
  } catch (err) {
    return ContentService.createTextOutput('error: ' + err);
  }
}
