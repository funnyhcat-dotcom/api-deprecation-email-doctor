# api-deprecation-email-doctor

A zero-dependency CLI that audits API/product deprecation email templates and notification runbooks before customers miss a migration deadline.

It checks subject clarity, affected scope, recipients, concrete dates, impact, migration path, before/after examples, call to action, support channels, segmentation/personalization, reminder cadence, plain-language structure, metrics, compliance nuances, and approval ownership.

## Quick start

```bash
npx api-deprecation-email-doctor docs/deprecation-email.md
```

## Checks

- clear subject line with action/deprecation/sunset wording
- affected products, APIs, endpoints, SDKs, versions, fields, parameters, webhooks
- recipients and who is affected
- concrete dates, deadline, effective date, sunset, removal date
- reason and customer impact
- migration path, replacement, upgrade checklist
- before/after code or API examples
- direct call to action
- support, CSM, ticket, email, escalation channel
- segmentation/personalization merge tags and usage signals
- reminder cadence and final notice sequence
- plain-language sections: summary, timeline, what to do, next steps
- delivery, open/click, bounce, migration completion metrics
- transactional/service notice, unsubscribe/preferences, privacy/compliance review
- product/engineering/docs/legal/support owners and sign-off

## CI

```bash
api-deprecation-email-doctor docs/deprecation-email.md --min-score 85
```

## License

MIT
