# PlantSense cloud starter
1. Create a Supabase project. Run database/schema.sql in SQL Editor.
2. Upload this folder to a private GitHub repository and import it into Vercel (framework Other).
3. In Vercel project environment variables set SUPABASE_URL (project URL), SUPABASE_SECRET_KEY (server-only secret key, not publishable key), DEVICE_TOKEN (long random secret). Redeploy.
4. Open the deployment URL. It should show no readings initially. Test via PowerShell: Invoke-RestMethod -Method Post -Uri 'https://YOUR-SITE.vercel.app/api/readings' -Headers @{Authorization='Bearer YOUR_DEVICE_TOKEN'} -ContentType 'application/json' -Body '{"moisture":62.4,"raw":1702}'
5. Open /api/readings to verify the saved test record. Delete test records via Supabase SQL editor before real logging.
6. Firmware integration is a subsequent step: send the same JSON over certificate-validated HTTPS once per minute from a separate task so networking cannot delay pump control. Do not use insecure TLS or expose the database key in firmware.

The dashboard and GET endpoint are public unless you add access control; only writes require a device token. No remote pump controls. Offline status is inferred from last upload (3 minutes). No retention policy yet. Free hosting limits apply. Not deployed or integration tested.
