# Ажилтан

## Server deployment

1. Create a PostgreSQL database.
2. Set `DATABASE_URL` to the PostgreSQL connection string.
3. Set `ADMIN_EMAIL` to the business owner's sign-up email.
4. Set `BETTER_AUTH_URL` to the public HTTPS application URL.
5. Deploy the Next.js application to Vercel or Railway.

```env
DATABASE_URL=postgresql://user:password@host:5432/database
ADMIN_EMAIL=owner@business.mn
BETTER_AUTH_URL=https://attendance.business.mn
```

GitHub Pages is only for the static browser demo. Authentication and database features require a server deployment.