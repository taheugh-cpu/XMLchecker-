# Tunisia Invoice Validator 🇹🇳

Validate and fix electronic invoices according to Tunisian TEIF/TTN standards under the 2026 Finance Law.

## Features

- ✅ XML Invoice Validation (TEIF/TTN compliant)
- ✅ Matricule Fiscal verification
- ✅ TVA Rates 2026 (19%, 13%, 7%, 0%)
- ✅ Timbre Fiscal (1.000 DT) checker
- ✅ Auto-Fix engine for XML corrections
- ✅ PDF generation with QR code
- ✅ Bilingual (Arabic/French)
- ✅ Mobile-first design
- ✅ Payment integration (Flouci + D17)

## Tech Stack

- Next.js 16 (App Router)
- Tailwind CSS v4
- TypeScript
- jsPDF + QRCode
- Supabase (optional)
- Sentry (error monitoring)

## Getting Started

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deployment to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
cd tunisia-invoice-validator
vercel

# Or connect GitHub repository at https://vercel.com
```

## Supabase Setup (Persistent Storage)

```bash
# 1. Create project at https://supabase.com

# 2. Create tables in SQL Editor:
```sql
-- Transactions table
create table transactions (
  id text primary key,
  invoice_id text not null,
  amount numeric not null default 2,
  method text check (method in ('flouci', 'd17')),
  status text check (status in ('pending', 'completed', 'verified', 'rejected')) default 'pending',
  phone_number text,
  proof_url text,
  created_at timestamptz default now(),
  completed_at timestamptz
);

-- Invoices table
create table invoices (
  id text primary key,
  invoice_xml text,
  validator_data jsonb,
  validation_result jsonb,
  created_at timestamptz default now()
);

-- Row Level Security
alter table transactions enable row level security;
alter table invoices enable row level security;

create policy "Anyone can read" on transactions for select using (true);
create policy "Anyone can read" on invoices for select using (true);
create policy "Service role can insert" on transactions for insert with check (true);
create policy "Service role can insert" on invoices for insert with check (true);
```

# 3. Add credentials to Vercel:
vercel env add FLOUCI_MERCHANT_ID production
vercel env add FLOUCI_API_KEY production
vercel env add NEXT_PUBLIC_SUPABASE_URL production
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY production
```

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `FLOUCI_MERCHANT_ID` | No | Flouci merchant ID |
| `FLOUCI_API_KEY` | No | Flouci API key |
| `FLOUCI_API_URL` | No | Flouci API endpoint (sandbox or production) |
| `NEXT_PUBLIC_SUPABASE_URL` | No | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | No | Supabase anon key |
| `NEXT_PUBLIC_SENTRY_DSN` | No | Sentry DSN for error monitoring |
| `SENTRY_ORG` | No | Sentry organization slug |
| `SENTRY_PROJECT` | No | Sentry project slug |
| `SENTRY_AUTH_TOKEN` | No | Sentry auth token for source maps |

## 2026 Tunisian Finance Law

Under the 2026 Finance Law:
- All businesses >100k DT annual revenue must issue electronic invoices
- Valid Matricule Fiscal (7 digits + 1 letter)
- TVA rates: 19% (standard), 13% (reduced), 7% (super-reduced)
- Timbre Fiscal: 1.000 DT mandatory

## Payment Methods

- **Flouci**: Instant mobile payment (Tunisia)
- **D17/ibank**: Manual transfer + screenshot proof

## License

MIT