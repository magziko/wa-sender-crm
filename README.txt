مرسل واتساب CRM (PWA)
الملفات: index.html, manifest.webmanifest, sw.js, icon-192.png, icon-512.png, libphonenumber-mobile.js, xlsx.mini.min.js
الرفع: ارفع كل الملفات في نفس المجلد على استضافة HTTPS (مثل GitHub Pages). التثبيت على الموبايل والعمل دون اتصال يحتاجان HTTPS.
فتح index.html مباشرة من الجهاز يعمل أيضًا، لكن دون تثبيت.
التخزين: IndexedDB في المتصفح. خذ نسخة احتياطية من الإعدادات > تنزيل ملف نسخة.
الترحيل: عند أول فتح، إن وُجدت بيانات المرسل القديم (wa_sender_v1) على نفس الموقع تُنقل تلقائيًا دون مسح الأصل. من موقع مختلف استخدم الاستيراد بملف النسخة.
supabase-schema.sql: اختياري للمزامنة لاحقًا، غير مفعّل.

--- v1.1 ---
- Languages: Arabic dialects (general, Egyptian, Gulf, Levant, Maghreb) and English CEFR levels A1-C2. Editable list.
- Every list supports add / edit / delete (stages and stage groups ask to move contacts first).
- Receive shares from other apps (Android Chrome, installed PWA): numbers, text, contacts (.vcf), .csv/.xlsx. Needs HTTPS and the service worker. Not supported on iOS: use the clipboard button in "Add numbers".
- Share button for backup and templates (navigator.share, falls back to download).

--- v1.2 ---
- Copy message button (send screen and template preview). Copy does not change stage or counters; "تم الإرسال" records a manual send.
- Contact report: Excel (.xlsx, RTL) or CSV, by period (today / yesterday / this week / last week / custom), with filters. Download or share.

--- v1.3 ---
- "اليوم" tab: today's and overdue follow-ups, remaining messages per line, one-tap +3d/+week/+month.
- Tags for contacts (editable/deletable), filter and bulk tag.
- Duplicate detection (same number in different formats, same name) and merge with confirmation (history kept).
- Fix: program filter in contacts no longer collides with the language list.
- v1.3.1: 29 more business-activity tags for POS prospects (34 total).
- v1.3.1: 29 more activity tags (34 total) + '＋ نشاط جديد' button in contact filter and contact sheet.

== v1.4 ==
- Renewal tracking: subscription end date per contact (+month/+3 months/+year), "Subscriptions ending" list in Today (overdue or within 14 days).
- Trial countdown: trial end date (7/15/30 days, extend), list in Today (within 3 days).
- Inactive customers: 30/60/90 days without contact, customers only or all.
- Daily close summary: messages sent per line, other contacts, tomorrow follow-ups, renewals/trials; copy/share.
- Disable (تعطيل) next to edit/delete for activities, stages, groups, languages, programs, lines, templates. Disabled items are hidden from lists/selectors until re-enabled.

== v1.5 ==
- Import from screenshot (Contacts > "من لقطة شاشة"): OCR runs in the browser (Tesseract.js, English digits model). Numbers + time are shown in a review table; nothing is saved until you confirm.
- Numbers already in the app (any format, last 9 digits) get the contact logged on the existing contact, no duplicate. Blocked numbers are skipped.
- IMPORTANT: upload the whole "ocr" folder next to index.html (about 11 MB). It is downloaded only when the feature is first used, then cached for offline use.

== v1.6 ==
- Backup import is now a real merge with a preview (what will be added/merged), apply, and undo. Optional Replace (explicit confirm + automatic safety backup download).
- Contacts match by normalized number (last 9 digits). Histories union without double entries (same-day messages at different times/lines are no longer collapsed). Most advanced stage, latest dates, tags unioned by name, templates matched by id or identical text, programs/lines/languages/stages merged without resurrecting deleted items or re-enabling disabled ones.
- Backups now also carry custom languages, country languages, deleted-item markers. Older backups still import.

== v1.7 ==
- New-customer onboarding checklist: editable/disable-able/deletable steps (Settings), per-customer progress, "stuck" list in Today.
- Customer suggestions and notes log per contact (dated, add/edit/delete), searchable from Contacts search and a Notes view; in backups and merge.

== v1.7.1 ==
Twenty-three ready-made message templates added, copied verbatim from the owner's messages: SnapOS welcome menu, POSBANK intro, SnapOS channel message, SnaPOS overview, subscription packages links, distributors message (Egypt), YouTube playlist link, KFH bank details, Bahrain IBAN, program rating link, Bahrain support, English ad, second YouTube playlist link, Pops Restaurant brochure link, business-solutions link, full SnapOS intro, short SnapOS intro, reseller services message, POSBANK Key Support contact (built from two screenshots), English ad v2 (signature corrected to "Mohamed - Posbank" at his request), app download links, support rating (question + Google link), Posbank Support contact (from screenshots).
Template order: pin (📌) and move up/down (▲▼) in the Templates tab, or switch to "most used" (by send count). The order applies to the Send tab pick too (pinned and first). Order and pins are saved in backups.
They are added once on first load (not re-added if you delete them). They do not change the default template pick (no stage set, except the overview = "interested" stage).
Templates marked "no variation" skip the automatic greeting variation and whitespace cleanup so the text is sent exactly as saved.
Bank details are in the templates, so they are also inside exported backup files.

== v1.7.2 ==
The two YouTube playlist templates now carry their real playlist names (read from YouTube): "Snapos POS Tutorials | شروحات نظام سنابوس" and "شرح برنامج بوبس ريستورنت | Pops Restaurant Tutorials". Link text unchanged. Copies already installed are renamed only if the title is still the placeholder.
The two support-contact templates (Key Support, Posbank Support) now say the hours are Bahrain time (بتوقيت البحرين / Bahrain time), per the owner.
In the app-download template, the signature "Mohamed - Posbank" moved from before the closing ("Best regards, Technical Support & Marketing Team") to after it.
Signatures: "Mohamed - Posbank" added at the end of the SnapOS channel message and the business-links message.
Generated translations (my wording, marked with a note in the template list, not in the sent text): distributors message (+English), English ad v1 and v2 (+Arabic). Original text kept exactly, then a "—" separator, then the translation.
Signatures: "Mohamed - Posbank" added at the end of the SnapOS channel message and the business-links message.
Generated translations (my wording, marked with a note in the template list, not in the sent text): distributors message (+English), English ad v1 and v2 (+Arabic). Original text kept exactly, then a "—" separator, then the translation.

== v1.7.3 ==
Thirteen generated templates: follow-up/demo templates (Arabic + English, signature "Mohamed - Posbank" last), tied to the stages: follow-up 1/2/3 for customers and for distributors, demo invitation (interested), thank-you after the demo (demo), distributor meeting invitation (interested) and thank-you after the meeting (meeting). Written from the facts in the owner's own messages (no prices, offers or guarantees); each has a "generated, review" note in the list (not in the sent text). They use the contact-name placeholder (name omitted when empty).
Also: offers for an introductory meeting / online demo, for the YouTube tutorials (both playlists) and for a training session (no price, time or free/included claim). The support-rating template now has an English version and the signature.

v1.7.4: added template t_yt_channel (YouTube channel promo, verbatim + signature).
v1.7.4: language order of bilingual templates varies per contact/send (field ord: ""=auto, a, e, n=fixed). Contact cards and mixed templates are fixed (n).

v1.7.5: search: any phone format (010.., +20 10.., 0020.., spaces/dashes, Arabic digits, last digits), name by any part and every word.
v1.7.5: paste/add numbers: name before or after the number, any format/spacing (+, 00, (), dashes, dots, Arabic digits, labels), name on the line above, several numbers per line. Screenshot import: name before the number is read and saved (editable in the review list); Arabic text reading added (ocr/ara.traineddata.gz).
v1.7.5 (cont.): export "سجل الدعم": 13 columns in the order of the support sheet (date M/D/YYYY, name, number [Egypt without 20], type, license/username, program, reason, summary, time [ص/م], employee, paid/free, next follow-up, notes); old report kept as an option. New fields: license/username per contact; reason, summary, employee, paid/free and time per log entry; default employee in settings. Extra phone numbers per contact (search, duplicate check, export note, make primary). Name box for number-only contacts and "merge into existing contact" picker.
v1.7.5 (cont. 2): log time = from/to fields (export '10:53 ص - 2:10 م', single time if only 'from'); setting for AM/PM or ص/م; report dialog shows a table preview and a 'copy table' button (tab-separated, 13 columns, pastes into Sheets/Excel).
