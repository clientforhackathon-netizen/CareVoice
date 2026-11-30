# CareVoice

CareVoice is a working prototype for clinic appointment reminders. It has two views: clinic staff and patients. There are no personal reminders.

## What the prototype does

- Clinic staff upload an appointment CSV containing patient name, age, language, phone number, appointment date and time, and things to bring.
- CareVoice checks the rows, fills appointment reminder records from the uploaded details, and shows a review before staff schedules them.
- Clinic staff can save a clinic contact number. Patients see a “Call clinic” link to ask questions about their appointment.
- On startup, CareVoice asks patients and clinic staff which language they want to use: English, Tamil, Hindi, Telugu, Kannada, Malayalam, Bengali, or Marathi. That choice translates the main screens, chat, alarm controls, and spoken reminder wording. Tap **Start speaking** to transcribe a question into the text box, review or edit it, and tap **Ask** to send. Replies and the assistant's first prompt are spoken aloud in the selected language. Each assistant message also has a speaker button to replay it.
- Patients enter the same phone number to find the clinic appointments linked to it.
- On first use, the app asks for a language first and then asks whether the person is a patient or clinic staff member. Both choices are saved in this browser; **Settings** lets them change language later and **Change role** reopens the role choice.
- The first alarm is scheduled for exactly 24 hours before the appointment's saved time. It beeps and speaks for up to 10 minutes, or until the patient stops it.
- When the patient stops the alarm, the app reads the appointment reminder and details aloud, then marks it acknowledged.
- If it is not acknowledged after 10 minutes, the reminder becomes “No response” and appears once in the clinic follow-up list. A browser notification is also attempted when allowed.
- When a suspended or reopened page becomes active, it checks the saved schedule again: within the 10-minute window it resumes the remaining time; after that it records the missed reminder and follow-up once. Times are stored as absolute timestamps, so changing the device time zone does not move the saved alarm instant.

## Start the app (frontend + backend + database)

This upgraded project runs three Docker services: the existing Nginx frontend, a Node.js/Express API, and PostgreSQL.

1. Copy `.env.example` to `.env` in the project folder.
2. Edit `.env` and replace `POSTGRES_PASSWORD`, `JWT_SECRET`, and `ADMIN_PASSWORD` with private values. Use at least 32 characters for `JWT_SECRET` and at least 12 characters for `ADMIN_PASSWORD`.
3. With Docker Desktop running, open PowerShell in this folder and run:

       docker compose up --build -d

4. Open http://localhost:8081. Check the API at http://localhost:8081/api/health.
5. Staff demo credentials are the `ADMIN_USERNAME` and `ADMIN_PASSWORD` values you set in `.env`.
6. Stop the services with `docker compose down`. To preserve the database, do not add `-v`.

The frontend is connected to the API for clinic staff sign-in, shared appointment import, patient phone lookup, clinic appointment loading, alarm status updates, and follow-up completion. Staff credentials are the values configured in `.env`. The demo patient lookup uses phone matching only and is not secure patient identity verification. Use fictional data only.

## Phone access and installation

- The page uses a responsive mobile layout, a web app manifest, home-screen icons, and a service worker that caches the app shell for offline reopening.
- For a same-Wi-Fi phone preview, find the computer's IPv4 address with `ipconfig` and open `http://<computer-ip>:8081` on the phone. Windows Firewall may ask you to allow Docker access. The phone and computer must be on the same Wi-Fi. This local address is not a public link, and appointments are stored in the shared PostgreSQL database.
- Service workers and full home-screen installation require a secure site. `http://localhost` is treated as secure only on the computer itself; a phone accessing a computer's plain HTTP IP cannot use those features. Publish the app to an HTTPS host to share it outside the local Wi-Fi and use PWA installation. On Android use the browser's Install app option; on iPhone open the HTTPS page in Safari, tap Share, then Add to Home Screen.
- The app's **Share app link** control warns when the current address is `localhost` so it is not mistaken for a phone-ready public URL. A public address still requires a hosting provider and HTTPS deployment.

You can also open index.html directly in a modern browser for a quick local preview.

## Appointment CSV

The included appointments-template.csv has the required columns:

    name,age,language,phone,date,time,bring

Use a date in YYYY-MM-DD format and time in 24-hour HH:MM format. Each valid row becomes a clinic-owned appointment reminder after the clinic reviews and confirms the upload. Invalid rows are listed for correction.

## Prototype boundaries

- No third-party AI API key is needed. The backend does require the private database, JWT, and staff credentials in `.env`. Spoken replies use browser speech synthesis, and voice questions use browser speech recognition when available. The app selects only a voice matching the chosen language. If the device has no matching voice, it keeps the text visible and tells the user to install that language's text-to-speech voice or choose another language. The help chat uses built-in FAQ responses; it does not connect to an AI service and does not provide health advice.
- Voice recognition and spoken replies need browser and device language support. If microphone input does not start, allow microphone access for `localhost` in browser site settings and reload. Spoken reminder details such as names and “things to bring” use the clinic's uploaded text, so staff should enter that text in the patient's preferred language. Some browsers may process speech through their own online recognition service.
- The frontend uses shared PostgreSQL storage for appointment import and lookup, and staff-protected API routes for clinic access and follow-up completion.
- Patient phone lookup and demo alarm-status updates are prototype conveniences, not secure identity verification. Do not use real patient information or treat this as a production clinic system.
- The clinic contact number remains browser-local to the current browser.
- This static browser prototype cannot wake itself after the browser is fully closed, and it cannot guarantee continuous sound while the operating system suspends a background tab. On reopen, it catches up and marks alarms missed instead of silently forgetting them. Truly closed-app alarms and reliable clinic-device notifications require a hosted scheduler/push server (or native app), shared patient/clinic storage, notification permissions, and platform-specific setup. Those services are not included here, so do not rely on this prototype for real medical appointment delivery.
- The assistant includes translated FAQs for its supported languages, but voice quality and recognition accuracy depend on the device. A production release should have the translations reviewed by fluent speakers and should test speech recognition on the target devices.
- Use fictional patient information in demos. The backend phone-number lookup is only a prototype mechanism, not secure patient authentication. See `server/README.md` for API routes and security boundaries.

## Checks

Run the logic and experience checks with Node.js:

    node --test tests/*.test.js

These tests check the first-use language/role progression, saved-role state logic, reminder and acknowledgement rules, mobile layout/PWA assets, and language voice matching. They do not replace hands-on testing on physical Android and iPhone devices.
