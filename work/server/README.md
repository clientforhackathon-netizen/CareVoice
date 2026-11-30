# CareVoice API (college-project backend)

This service is intended for a local college demonstration with fictional patient records only.

## API routes

| Method | Route | Access | Purpose |
|---|---|---|---|
| GET | `/api/health` | Public | API and database health |
| POST | `/api/auth/login` | Public, rate-limited | Staff sign-in; returns an 8-hour JWT |
| GET | `/api/auth/me` | Staff JWT | Current staff account |
| GET | `/api/appointments` | Staff JWT | List appointments; optional `?status=missed` |
| POST | `/api/appointments/bulk` | Staff JWT | Validate and import 1–500 CSV-parsed rows |
| PATCH | `/api/appointments/:id/status` | Public demo status update | Save ringing, acknowledged or missed state for fictional demo records |\n| PATCH | `/api/appointments/:id/followup` | Staff JWT | Mark a missed appointment as contacted |
| POST | `/api/patient/appointments` | Public demo lookup | Find fictional appointments by phone number |

All requests and responses use JSON. Staff-protected routes require `Authorization: Bearer <token>`.

### Bulk import body

```json
{
  "appointments": [
    {
      "name": "Demo Patient",
      "age": 34,
      "language": "en-IN",
      "phone": "9876543210",
      "date": "2026-12-05",
      "time": "10:30",
      "bring": "Previous reports"
    }
  ]
}
```

The import returns inserted, duplicate and invalid row counts. Supported languages match the current app: `en-IN`, `ta-IN`, `hi-IN`, `te-IN`, `kn-IN`, `ml-IN`, `bn-IN`, `mr-IN`.

## Security and demo limits

- Staff passwords are stored as bcrypt hashes; JWTs expire after eight hours.
- Login attempts are rate-limited, request bodies are size-limited, and Helmet sets HTTP security headers.
- Database queries are parameterized and the API is not exposed directly to the host; Nginx proxies `/api/` on the same origin.
- The patient phone lookup is deliberately a demonstration convenience, not identity verification. Do not use real patient information or deploy this as a real clinic system.
- The browser interface uses the API for staff sign-in, appointment import, patient lookup, clinic appointment loading and follow-up completion. Alarm delivery still requires the patient page to remain open in this prototype.
