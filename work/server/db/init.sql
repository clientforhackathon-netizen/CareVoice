CREATE TABLE IF NOT EXISTS staff_users (
  id BIGSERIAL PRIMARY KEY,
  username VARCHAR(80) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  display_name VARCHAR(120) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS appointments (
  id BIGSERIAL PRIMARY KEY,
  patient_name VARCHAR(120) NOT NULL,
  age SMALLINT NOT NULL CHECK (age BETWEEN 0 AND 120),
  language VARCHAR(10) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  appointment_at TIMESTAMPTZ NOT NULL,
  bring_items TEXT NOT NULL DEFAULT '',
  status VARCHAR(20) NOT NULL DEFAULT 'scheduled'
    CHECK (status IN ('scheduled', 'ringing', 'acknowledged', 'missed', 'contacted')),
  alarm_started_at TIMESTAMPTZ,
  acknowledged_at TIMESTAMPTZ,
  missed_at TIMESTAMPTZ,
  followup_completed_at TIMESTAMPTZ,
  created_by BIGINT REFERENCES staff_users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (phone, patient_name, appointment_at)
);

CREATE INDEX IF NOT EXISTS appointments_phone_idx ON appointments(phone);
CREATE INDEX IF NOT EXISTS appointments_followup_idx ON appointments(status, appointment_at);
