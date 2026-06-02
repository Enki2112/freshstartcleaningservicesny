# Fresh Start Cleaning Services Deployment

## Stack

- Static HTML, CSS, and JavaScript
- Netlify for hosting and form submissions
- Stripe Payment Links for approved booking deposits
- Optional Cloudflare DNS and analytics

## Netlify Setup

1. Push this folder to a GitHub repository.
2. In Netlify, create a new site from that repository.
3. Use these build settings:
   - Build command: leave blank
   - Publish directory: `.`
4. Deploy the site.
5. In Netlify, open Forms and enable form detection if it is not already enabled.
6. Redeploy after enabling form detection.

The forms are already configured:

- Homepage form name: `quote`
- Social page form name: `social-quote`
- Success page: `/thank-you.html`
- Business email: `freshstartcleaningservicesny@gmail.com`

## Stripe Deposit Link

Replace every placeholder Stripe URL:

```txt
https://buy.stripe.com/REPLACE_WITH_PAYMENT_LINK
```

Use the live Payment Link from Stripe for the approved cleaning deposit.

## Domain Setup

1. Buy or connect a domain in Netlify.
2. Follow Netlify's DNS instructions.
3. Confirm HTTPS is active.
4. Test both `www` and non-`www` versions.

## Launch Checklist

- Quote forms appear in Netlify Forms after a test submission.
- Stripe deposit link opens the live payment page.
- Phone links call `+16464791845`.
- Email links open `freshstartcleaningservicesny@gmail.com`.
- Homepage, social page, and thank-you page load over HTTPS.
- Social share image loads from `/assets/fs-homepage.png`.
- Business service area and final domain are added wherever needed.
