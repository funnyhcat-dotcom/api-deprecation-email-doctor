# API Deprecation Email Runbook

## Subject and Summary
Subject: Action required: v1 Charges API deprecation on 2026-09-30

Plain language TL;DR: the v1 Charges API endpoint is deprecated. You need to migrate to the v2 Payments API before 2026-09-30 or requests will fail after the removal date.

## Affected Scope and Recipients
Affected products: Payments API, Charges endpoint, Node/Python SDK v1, `X-Api-Version: 2020-01-01`, `charge.created` webhook field, and legacy `amount_cents` parameter. The notice is sent to developer admins, workspace owners, technical contact, billing contact, CSM/account manager, and affected tenant/account recipients. Dynamic merge tags include account id, workspace id, tenant id, affected endpoint, last used date, and usage count.

## Timeline and Impact
Effective date: 2026-06-30. Reminder cadence: 90 days, 60 days, 30 days, weekly final reminders, and final notice 7 days before sunset. Sunset / end of life / EOL deadline and removal date: 2026-09-30. If no action is taken, requests to the deprecated endpoint will stop working and return `410 Gone`. Reason: security, compliance, performance, and API consistency improvements.

## Migration Path and CTA
Action required: please migrate, update, test, and confirm completion. Upgrade path: replace v1 Charges with v2 Payments, update SDK version, test in sandbox, deploy, then confirm migration in dashboard. Contact support if you need an extension review.

```http
# Before
POST /v1/charges
X-Api-Version: 2020-01-01

# After
POST /v2/payments
X-Api-Version: 2026-06-30
```

## Support, Compliance, Metrics, Approval
Support channel: open a support ticket, email api-support@example.com, contact your CSM, or use Slack community escalation. This is a transactional service notice with legal/compliance review; unsubscribe preferences are respected for marketing but critical service notices may still be delivered under privacy/GDPR/CAN-SPAM guidance.

Metrics dashboard tracks delivery, bounce rate, open rate, click rate, unsubscribe/preference changes, migration rate, completion, and affected accounts remaining.

Owner: Product with Engineering, Docs, Legal, Support, and Customer Success approval/sign-off before sending.
