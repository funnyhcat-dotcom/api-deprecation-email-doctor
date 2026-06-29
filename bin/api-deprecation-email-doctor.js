#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { auditDeprecationEmailDocs, formatReport, parseArgs } from '../src/index.js';
const help=`api-deprecation-email-doctor

Audit API/product deprecation email templates and notification runbooks for subject clarity, affected scope, recipients, concrete dates, impact, migration path, examples, CTA, support channels, reminder cadence, metrics, compliance, approvals, and ownership.

Usage:\n  api-deprecation-email-doctor <file.md> [--min-score 80] [--json] [--expect-fail]\n`;
try{const args=parseArgs(process.argv.slice(2));if(args.help){console.log(help);process.exit(0)}if(!args.file)throw new Error('Missing file. Run with --help for usage.');const report=auditDeprecationEmailDocs(readFileSync(args.file,'utf8'),{minScore:args.minScore});if(args.json)console.log(JSON.stringify(report,null,2));else console.log(formatReport(report));process.exit((args.expectFail?!report.passed:report.passed)?0:1)}catch(e){console.error(`api-deprecation-email-doctor: ${e.message}`);process.exit(2)}
