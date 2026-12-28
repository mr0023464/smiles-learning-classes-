# Supabase Setup Guide — Smile's Learning Classes

Is guide se aapki website ka data (`enquiries`, `page_events`, `courses`, `profiles`, `attendance`, `test_results`, `payments`, `study_materials`) browser `localStorage` ki jagah **real cloud PostgreSQL database (Supabase)** mein save hoga.

---

## Step 1: Free Supabase Project Banao
1. [https://supabase.com](https://supabase.com) par jao aur free account se sign in karo.
2. **New Project** click karo:
   - **Name:** `smiles-learning-classes`
   - **Database Password:** strong password set karke kahin safe rakho.
   - **Region:** `South Asia (Mumbai)` choose karo (India ke liye fastest).
3. Project ready hone ka ~1 minute wait karo.

## Step 2: Database Tables Create Karo (SQL Script Run)
1. Supabase Dashboard mein left sidebar se **SQL Editor** → **New query** kholo.
2. Is project ki file [`supabase/schema.sql`](./supabase/schema.sql) ka **poora content** copy-paste karo.
3. **Run** button dabao.
4. Ab **Table Editor** mein aapko saare 9 tables (`profiles`, `courses`, `enrollments`, `enquiries`, `attendance`, `test_results`, `study_materials`, `payments`, `page_events`) aur 6 pre-loaded courses dikhenge!

## Step 3: API Keys `.env.local` Mein Daalo
1. Supabase Dashboard → **Project Settings** → **API** kholo.
2. `.env.local.example` ko copy karke `.env.local` naam se save karo (`my coaching/my-app/.env.local`).
3. Apne project ke values paste karo:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
   ```
   *(Kabhi bhi `service_role` key frontend `.env.local` mein mat daalna — sirf public **anon** key use karo!)*

## Step 4: Dev Server Restart Karo
```powershell
cd "c:\Users\HP\OneDrive\Desktop\my coaching\my-app"
npm run dev
```

## Step 5: Test Karo
1. `http://localhost:3000/contact` par jaake ek test enquiry submit karo.
2. Supabase Dashboard → **Table Editor** → **`enquiries`** mein jaao — aapki live enquiry turant dikhegi!
3. Alag-alag pages khol kar **`page_events`** table check karo — live page views & clicks save ho rahe honge.

---

## Security Note (Important!)
`supabase/schema.sql` mein **Row Level Security (RLS)** ON hai:
- Koi bhi visitor/parent `/contact` se enquiry aur analytics event **insert** kar sakta hai.
- Student ke phone numbers/emails koi random visitor **padh nahi sakta**.
- Admin ke roop mein aap saari enquiries Supabase Dashboard → **Table Editor** mein dekh sakte ho.
- Jab aap website ke `/login` page par real **Supabase Auth** sign-in add kar doge, tab sirf `role = 'admin'` / `'teacher'` users hi `/analytics` mein live database rows read & update kar payenge.
