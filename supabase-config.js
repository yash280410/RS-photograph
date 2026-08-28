```javascript
/* =========================================================
   RS PHOTOGRAPHY
   SUPABASE CONFIGURATION
========================================================= */

/*
   IMPORTANT:
   Replace these two values with the public client
   credentials from your Supabase project.

   NEVER put:
   - database password
   - service_role key
   - secret key

   in this file.
*/

const SUPABASE_URL =
    "https://dazguesfusfmvgfwuqnk.supabase.com";

const SUPABASE_ANON_KEY =
    "sb_publishable_oZnvdj_k5vp8_gK_XLh3Lg_a3mgpJ4T";


/* ---------------------------------------------------------
   CREATE SUPABASE CLIENT
--------------------------------------------------------- */

const supabaseClient =
    window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_ANON_KEY
    );


/* ---------------------------------------------------------
   CONNECTION TEST
--------------------------------------------------------- */

console.log(
    "RS Photography: Supabase client initialized."
);
```
