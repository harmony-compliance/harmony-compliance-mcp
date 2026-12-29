---
name: harmony-compliance
description: Call the Harmony Compliance MCP gateway for rule-based UK, EU and global compliance checks and Ed25519 signed receipts.
---

# Harmony Compliance

Harmony Compliance is a hosted MCP gateway for 64 compliance engines covering UK, EU and global rules. Use it when a task needs a check against a published rule pack, or a signed receipt of that check.

Endpoint: `https://harmonycompliance.co.uk/mcp`

## When this is relevant

- UK CBAM 2027 scope and the £50,000 threshold (CBAM Vault)
- HMRC digital platform seller reporting, SI 2023/817 (PlatformXML)
- UK mandatory payrolling of benefits from April 2027 (BIK Batch)
- UK VAT, including the VAT Margin Scheme, income tax, National Insurance, corporation tax and statutory pay (Rights & Tax Desk)
- EN 16931 and Peppol BIS Billing 3.0 e-invoices (InvoiceXML)
- EUDAMED device records and GS1 GMN check characters (MedXML)
- Sustainability reports and LEI checks (SustainabilityXML)
- EU AI Act classification and Annex IV files (AIActGuard)
- SBOM checks against NTIA minimum elements and the EU Cyber Resilience Act (CRA-SBOM)
- eFTI freight records, Regulation (EU) 2020/1056 (eFTI Guard)
- EU F-Gas rules, Regulation (EU) 2024/573 (EU F-Gas Guard)
- OECD CARF, UK and EU DAC8 cryptoasset reporting XML (CARF-XML)

## How to call it

1. Connect to `https://harmonycompliance.co.uk/mcp`, or run `node bin/harmony-mcp.js` from this repository.
2. Call `find_check` with a plain-English `task`, or browse with `list_checks` and an optional `area`. Read the selection guides to choose between similar checks.
3. Call `describe_check` with the `check_id` to get the inputs, official rulebook and an example. Optionally call `get_template`.
4. Call `run_check` with `check_id` and your `data`. Verify the result receipt with `verify_receipt`.

Power users can connect to `https://harmonycompliance.co.uk/mcp/full` to list the 57 individual and gateway tools. Previous tool names remain callable by name on `/mcp`.

Free sample calls do not need a key. Paid plans are £9 PAYG, £69/month Pro and £159/month Bureau. If a key is available, send it as `Authorization: Bearer` or set `HARMONY_API_KEY` for the local bridge.

## Receipts and privacy

Successful tool results can include a `harmony_receipt` signed with Ed25519. The public key is at https://harmonycompliance.co.uk/.well-known/jwks.json. A receipt can be checked with POST https://harmonycompliance.co.uk/api/verify-receipt.

Checks on the website tool pages run in the browser. An MCP call sends its input to the gateway for that one check. Harmony Compliance states that MCP inputs are not stored and are not used for training.

Results are automated pre-flight checks, not legal, tax or accounting advice.

Contact: hello@harmonycompliance.co.uk
