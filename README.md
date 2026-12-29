# Harmony Compliance MCP

One connection for AI agents and developer tools to Harmony Compliance: 64 UK, EU and global compliance engines, with signed receipts for paid checks.

- Default endpoint: `https://harmonycompliance.co.uk/mcp` (streamable HTTP, JSON-RPC 2.0)
- Full endpoint for power users: `https://harmonycompliance.co.uk/mcp/full` (or `https://harmonycompliance.co.uk/mcp?tools=all`)

The default endpoint lists **six tools** that give access to all 64 compliance engines and their specialised operations. Read-only checks report whether supplied records match the supported official rules and explain what to correct. Plain-English fixes for common error codes are at [harmonycompliance.co.uk/errors](https://harmonycompliance.co.uk/errors).

This repository is a thin client only. It forwards MCP messages to the hosted gateway. It does not contain the compliance engines or rule packs.

## How to use the tools

| Tool | What it does |
| --- | --- |
| `find_check` | Takes a plain-English task in `task` and returns the best one to three checks, explaining why each fits and how it differs from similar checks. |
| `list_checks` | Lists checks, optionally filtered by `area`: payroll, vat, tax, customs, property, products and environment, payments and accounts, consumers, or digital and business. |
| `describe_check` | Takes a `check_id` and returns its inputs, official rulebook, date last checked and an example. |
| `run_check` | Takes a `check_id` and your `data`, and returns the verdict and a receipt. |
| `get_template` | Returns a blank template or an example file for a check. |
| `verify_receipt` | Verifies a receipt and, optionally, the saved result that belongs to it. |

Start with `find_check`, call `describe_check` for the chosen check, then call `run_check`. Every check explains when to use it and which other check to use in similar situations. Finding, listing and describing checks, getting templates and verifying receipts do not use free check requests or paid credits. Running a check uses one request or credit under the usual plan.

## Example

```bash
curl -s https://harmonycompliance.co.uk/mcp -H 'Content-Type: application/json' -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"find_check","arguments":{"task":"Check my quarterly VAT return under the flat rate scheme"}}}'
```

## Connect

Remote MCP (Cursor, Claude Desktop, VS Code). Copy [`mcp.json`](mcp.json):

```json
{
  "mcpServers": {
    "harmony-compliance": {
      "url": "https://harmonycompliance.co.uk/mcp"
    }
  }
}
```

- Cursor: add the block to `.cursor/mcp.json` in the project, or to `~/.cursor/mcp.json`.
- Claude Desktop: add the block to `claude_desktop_config.json`. If that client only starts local stdio servers, use the bridge below.
- VS Code: add the same server under `servers` in `.vscode/mcp.json`, with `"type": "http"`.

Local stdio bridge, for clients that launch a command:

```bash
npx -y @harmony-compliance/mcp
```

*(Or straight from GitHub: `npx -y github:harmony-compliance/harmony-compliance-mcp`)*

Optional: set `HARMONY_API_KEY` to send an All-Access key as `Authorization: Bearer`. Free sample calls do not need a key.

```json
{
  "mcpServers": {
    "harmony-compliance": {
      "command": "npx",
      "args": ["-y", "@harmony-compliance/mcp"]
    }
  }
}
```

To connect the local bridge to the full endpoint, set `HARMONY_MCP_URL` to `https://harmonycompliance.co.uk/mcp/full`.

## Full endpoint for power users

`https://harmonycompliance.co.uk/mcp/full` lists the previous **57 tools**: 4 gateway tools, 20 `validate_*` tools and 33 `check_*` tools. Both endpoints use the same access key and limits. To use the full set with the local bridge, set `HARMONY_MCP_URL=https://harmonycompliance.co.uk/mcp/full`.

Existing clients keep working: all previous tool names remain callable by name on the default `/mcp` endpoint, although they are only listed on the full endpoint.

| Gateway tool on the full endpoint | What it does |
| --- | --- |
| `list_compliance_engines` | Lists the compliance engines, their URLs and tool names. |
| `list_engine_tools` | Lists one engine's tools and input details. |
| `call_engine_tool` | Runs an engine tool. |
| `check_all_access_key` | Reports whether the key on the request is active. Does not use a credit. |

## Catalogue of checks

Pass any identifier below as `check_id` to the default tools. Set `include_related` to `true` in `list_checks` to see additional specialised operations.

### Payroll

| Check | Selection guide |
| --- | --- |
| `bik-batch` | Use this when an employer provides company cars, vans or medical benefits. Do NOT use this when the employee uses their own vehicle and receives mileage payments, use check_uk_amap_mileage; for small gifts, use check_uk_trivial_benefits. |
| `validate_uk_era25` | Use this when you are reviewing UK rotas, contract hours, shift notice or changes to employment terms. Do NOT use this when you are checking the amount of sick pay for an absence, use check_uk_ssp; for hourly pay, use check_uk_nmw. |
| `check_eu_pay_transparency` | Use this when an employer in the EU needs gender pay gap indicators or pay transparency checks. Do NOT use this when the employer is reporting the UK gender pay gap, use check_uk_gender_pay_gap. |
| `check_uk_nmw` | Use this when you need to know whether a UK worker's pay meets the minimum wage after deductions. Do NOT use this when you are checking holiday entitlement or holiday pay, use check_uk_holiday_pay. |
| `check_uk_gender_pay_gap` | Use this when a UK employer is preparing its statutory gender pay gap report. Do NOT use this when the employer reports under EU law, use check_eu_pay_transparency. |
| `check_uk_auto_enrolment` | Use this when an employer needs to check staff pension enrolment and minimum contributions. Do NOT use this when an individual needs to check pension savings against their annual tax allowance, use check_uk_pension_aa. |
| `check_uk_holiday_pay` | Use this when you need to check annual leave entitlement or pay during annual leave. Do NOT use this when the employee is on maternity, paternity or other family leave, use check_uk_family_pay. |
| `check_uk_ssp` | Use this when an employee was off sick and you need to check Statutory Sick Pay. Do NOT use this when the employee was taking maternity or parental leave, use check_uk_family_pay; for a general review of rotas and employment terms, use validate_uk_era25. |
| `check_uk_rti_fps` | Use this when you are about to send HMRC a complete payroll submission (FPS or EPS). Do NOT use this when you only need to verify employer National Insurance, use check_uk_employer_nic; for student loan deductions alone, use check_uk_student_loan_payroll. |
| `check_uk_redundancy_pay` | Use this when an employee is being made redundant and you need to check redundancy pay, notice or consultation. Do NOT use this when the concern is a change to an existing employee's contract or shifts, use validate_uk_era25. |
| `check_uk_family_pay` | Use this when an employee is receiving statutory maternity, paternity, adoption, shared parental or neonatal care pay. Do NOT use this when the employee is taking annual leave, use check_uk_holiday_pay; for sickness, use check_uk_ssp. |
| `check_uk_employer_nic` | Use this when you need to check the employer's own National Insurance contributions or Employment Allowance. Do NOT use this when you need to check the whole payroll report sent to HMRC, use check_uk_rti_fps; for deductions for student loans, use check_uk_student_loan_payroll. |
| `check_uk_student_loan_payroll` | Use this when you need to check student or postgraduate loan deductions from an employee's pay. Do NOT use this when you need the employer's National Insurance, use check_uk_employer_nic; for the complete payroll submission, use check_uk_rti_fps. |
| `check_uk_amap_mileage` | Use this when an employer reimburses employees for business journeys or miles driven. Do NOT use this when the employer provides a company car as a benefit, use bik-batch. |
| `check_uk_trivial_benefits` | Use this when an employer gives staff a small non-cash gift. Do NOT use this when the employer provides a company car, van or medical benefit, use bik-batch. |

### Vat

| Check | Selection guide |
| --- | --- |

### Tax

| Check | Selection guide |
| --- | --- |
| `platform-xml` | Use this when an online platform must report its sellers to HMRC. Do NOT use this when the platform provides cryptoasset services, use carf-xml. |
| `carf-xml` | Use this when a cryptoasset service provider must report customer transactions. Do NOT use this when a general digital marketplace must report its sellers, use platform-xml; for an individual's tax on gains, use check_uk_cgt. |
| `validate_uk_mtd_itsa` | Use this when a sole trader or landlord is preparing an in-year quarterly income and expense update. Do NOT use this when you are checking the individual's annual income tax return, use check_uk_self_assessment; for a late submission penalty, use check_uk_hmrc_penalty_points. |
| `check_uk_cis300` | Use this when a contractor is preparing the monthly return for tax deducted from construction subcontractors. Do NOT use this when you are checking VAT on a construction invoice, use check_uk_vat_drc. |
| `check_uk_self_assessment` | Use this when you are checking an individual's annual Self Assessment income tax return. Do NOT use this when you only need tax on selling an asset, use check_uk_cgt; for dividend vouchers alone, use check_uk_dividend_tax; for quarterly in-year updates, use validate_uk_mtd_itsa. |
| `check_uk_ct600` | Use this when you are checking a limited company's Corporation Tax return. Do NOT use this when you are filing the company's accounts with Companies House, use validate_uk_eccta_ixbrl; for a shareholder's tax on dividends, use check_uk_dividend_tax. |
| `check_uk_cgt` | Use this when someone sold a property, shares or another asset and needs to check tax on the gain. Do NOT use this when you need the individual's full annual income tax return, use check_uk_self_assessment; for tax when buying property, use check_uk_sdlt. |
| `check_uk_dividend_tax` | Use this when you need to check tax on dividend vouchers or whether a company can legally pay a dividend. Do NOT use this when you need the shareholder's complete annual tax return, use check_uk_self_assessment. |
| `check_uk_tax_free_childcare` | Use this when parents want to know whether they qualify for government childcare account top-ups. Do NOT use this when the question concerns Child Benefit repayments by higher earners, use check_uk_hicbc. |
| `check_uk_hmrc_penalty_points` | Use this when a VAT or digital income tax submission or payment was late and you need the penalty. Do NOT use this when you need to check the figures in the VAT return itself, use check_uk_mtd_vat. |
| `check_uk_hicbc` | Use this when a household receives Child Benefit and a parent has a high income. Do NOT use this when the household needs government support for childcare costs, use check_uk_tax_free_childcare. |
| `check_uk_marriage_bpa` | Use this when a couple wants to transfer Marriage Allowance or claim Blind Person's Allowance. Do NOT use this when you need the person's complete annual tax return, use check_uk_self_assessment. |
| `check_uk_pension_aa` | Use this when an individual needs to check pension savings against annual allowance and carry-forward limits. Do NOT use this when an employer needs to check workplace pension enrolment, use check_uk_auto_enrolment. |

### Customs

| Check | Selection guide |
| --- | --- |
| `validate_uk_cbam` | Use this when you need to know whether a specific imported commodity is covered by the UK carbon border tax. Do NOT use this when you need to test total imports against the £50,000 registration threshold, use cbam_threshold_check. |
| `efti-guard` | Use this when you need to check electronic freight information used during transport in the EU. Do NOT use this when you need the pre-arrival safety declaration for cargo entering the EU, use validate_eu_ics2_r3. |
| `validate_uk_cds` | Use this when you have a complete UK import or export customs declaration to review before sending it to HMRC. Do NOT use this when the goods are returning to the UK after export, use validate_uk_rgr; for a pre-arrival EU safety declaration, use validate_eu_ics2_r3. |
| `validate_eu_ics2_r3` | Use this when cargo is about to enter the EU and you must submit pre-arrival safety information. Do NOT use this when you are making a UK customs declaration, use validate_uk_cds; for electronic records carried during EU freight transport, use efti-guard. |
| `validate_uk_eu_tca_origin` | Use this when you want to claim reduced or zero duty for goods traded between the UK and EU based on where they originated. Do NOT use this when you only need the classification or carbon status of UK imports, use validate_uk_cbam; for the complete UK customs declaration, use validate_uk_cds. |
| `validate_uk_rgr` | Use this when previously exported goods are returning to the UK and you want duty or VAT relief. Do NOT use this when the goods are a first-time import, use validate_uk_cds. |

### Property

| Check | Selection guide |
| --- | --- |
| `check_uk_rra25` | Use this when you are checking a residential tenancy or rent increase in England. Do NOT use this when you are checking a commercial property's business rates, use check_uk_business_rates. |
| `check_uk_sdlt` | Use this when someone is buying property in England or Northern Ireland. Do NOT use this when someone is selling property or another asset at a gain, use check_uk_cgt. |
| `check_uk_business_rates` | Use this when you need to check the rates bill for a commercial property in England. Do NOT use this when you are buying the property, use check_uk_sdlt; for a residential tenancy, use check_uk_rra25. |

### Products and environment

| Check | Selection guide |
| --- | --- |
| `med-xml` | Use this when you need to check regulatory identifier records for medical devices submitted to EUDAMED. Do NOT use this when you are checking a general consumer product listing, use check_eu_gpsr. |
| `fgas-guard` | Use this when you operate equipment containing fluorinated refrigerant gases. Do NOT use this when you are checking a battery, use validate_eu_battery_passport. |
| `validate_eudr_dds` | Use this when you place cattle, cocoa, coffee, oil palm, rubber, soya or wood products on the EU market and must show where they were produced. Do NOT use this when you need a UK-EU preferential tariff claim, use validate_uk_eu_tca_origin. |
| `validate_uk_epr_ram` | Use this when you must report packaging supplied in the UK and estimate producer recycling fees. Do NOT use this when you need UK tax on plastic packaging, use validate_uk_ppt; for packaging design rules in the EU, use validate_eu_ppwr. |
| `validate_eu_battery_passport` | Use this when you need to check an EU battery passport, its QR code or recycled content. Do NOT use this when you are checking ordinary consumer product listings, use check_eu_gpsr. |
| `validate_uk_dwt` | Use this when waste is being transferred to a UK carrier or receiving site. Do NOT use this when you are reporting packaging placed on the market, use validate_uk_epr_ram. |
| `validate_eu_ppwr` | Use this when you need to check the design, chemicals or empty space of packaging sold in the EU. Do NOT use this when the packaging is supplied in the UK, use validate_uk_epr_ram. |
| `validate_eu_clp_pcn_ufi` | Use this when you sell a hazardous chemical mixture in the EU and need to notify poison centres. Do NOT use this when the product is an ordinary consumer item and you need to check its online listing, use check_eu_gpsr. |
| `check_eu_gpsr` | Use this when you publish consumer products for sale online in the EU. Do NOT use this when the product is a medical device, use med-xml; for a battery passport, use validate_eu_battery_passport. |

### Payments and accounts

| Check | Selection guide |
| --- | --- |
| `invoice-xml` | Use this when you have a European EN 16931 or Peppol electronic invoice. Do NOT use this when the invoice is Polish KSeF or UAE PINT-AE, use validate_global_einvoice. |
| `validate_iso20022_cbpr` | Use this when you are about to send an individual bank payment file and need to check its accounts and addresses. Do NOT use this when you need a payment provider's quarterly report of cross-border payments, use validate_eu_cesop. |
| `validate_uk_eccta_ixbrl` | Use this when a company is filing its annual accounts with Companies House. Do NOT use this when the company is filing its corporation tax return with HMRC, use check_uk_ct600. |
| `validate_eu_cesop` | Use this when an EU payment service provider is preparing its quarterly cross-border payment report. Do NOT use this when you want to check one payment instruction before sending money, use validate_iso20022_cbpr. |
| `validate_global_einvoice` | Use this when you have a Polish KSeF or UAE PINT-AE electronic invoice. Do NOT use this when you have another European EN 16931 or Peppol invoice, use invoice-xml. |

### Consumers

| Check | Selection guide |
| --- | --- |
| `validate_uk261_flight` | Use this when a passenger wants to know what compensation is due for a disrupted flight. Do NOT use this when the passenger is asking about a refund from an online shop or a non-flight consumer contract, use consumer_rights_verify. |
| `check_uk_dmcc_subscription` | Use this when a business offers consumers a subscription and needs to check renewals and cancellation. Do NOT use this when a consumer wants to know about a refund, warranty or returned purchase, use consumer_rights_verify. |

### Digital and business

| Check | Selection guide |
| --- | --- |
| `sustainability-xml` | Use this when a company is preparing an EU or UK sustainability disclosure report. Do NOT use this when you are checking deforestation due diligence for specific goods, use validate_eudr_dds. |
| `aiact-guard` | Use this when you need to classify an artificial intelligence system under the EU AI Act. Do NOT use this when you need to check the software components supplied with a product, use cra-sbom. |
| `cra-sbom` | Use this when you need to check a software bill of materials against the EU Cyber Resilience Act. Do NOT use this when you are reporting a cyber security incident that has already happened, use check_eu_nis2_incident. |
| `validate_dora_roi` | Use this when an EU financial entity must maintain its register of technology service providers. Do NOT use this when you must report a cyber security incident under NIS2, use check_eu_nis2_incident. |
| `check_uk_payment_practices` | Use this when a large business must report how quickly it pays its suppliers. Do NOT use this when you need to check a bank payment message, use validate_iso20022_cbpr. |
| `check_eu_nis2_incident` | Use this when an essential or important EU organisation must report a cyber security incident. Do NOT use this when you need to check a software bill of materials, use cra-sbom; for a financial entity's technology supplier register, use validate_dora_roi. |

## The standalone tools

| Tool | Rule pack | Citation |
| --- | --- | --- |
| [CBAM Vault](https://cbam.harmonycompliance.co.uk/) | UK carbon border tax from 1 January 2027, including the £50,000 threshold | UK CBAM 2027 |
| [PlatformXML](https://platform.harmonycompliance.co.uk/) | HMRC digital platform seller reporting | SI 2023/817 |
| [BIK Batch](https://bik.harmonycompliance.co.uk/) | Mandatory payrolling of benefits in kind from April 2027 | HMRC BIK 2027 |
| [Rights & Tax Desk](https://desk.harmonycompliance.co.uk/) | UK VAT, including the VAT Margin Scheme, plus income tax, National Insurance, corporation tax, statutory pay and consumer rights | UK VAT Margin |
| [InvoiceXML](https://invoice.harmonycompliance.co.uk/) | European e-invoices, IBAN and VAT numbers | EN 16931 / Peppol BIS 3.0 |
| [MedXML](https://med.harmonycompliance.co.uk/) | EUDAMED device records, UDI and SRN | EUDAMED GS1 GMN |
| [SustainabilityXML](https://sustainability.harmonycompliance.co.uk/) | Sustainability reports and LEI checks | EU EUDR / ESRS |
| [AIActGuard](https://aiact.harmonycompliance.co.uk/) | EU AI Act risk classification and Annex IV technical files | EU AI Act |
| [CRA-SBOM](https://sbom.harmonycompliance.co.uk/) | Software bills of materials | NTIA/CISA SBOM |
| [eFTI Guard](https://efti.harmonycompliance.co.uk/) | Electronic freight transport records | Reg (EU) 2020/1056 |
| [EU F-Gas Guard](https://fgas.harmonycompliance.co.uk/) | F-gas equipment, GWP limits and leak checks | Reg (EU) 2024/573 |
| [CARF-XML](https://carf.harmonycompliance.co.uk/) | Cryptoasset reporting XML | OECD CARF-XML |

## HMRC and EU error-code lookup

| Search string | Rule pack |
| --- | --- |
| `DPI_OECD` | PlatformXML (SI 2023/817) |
| `DocRefId` | PlatformXML (SI 2023/817) |
| `50007` | PlatformXML (SI 2023/817) |
| `80001` | PlatformXML (SI 2023/817) |
| `BR-CO-15` | InvoiceXML (EN 16931 / Peppol BIS 3.0) |
| `PEPPOL-EN16931-R008` | InvoiceXML (EN 16931 / Peppol BIS 3.0) |
| `GS1 GMN check-digit` | MedXML (EUDAMED GS1 GMN) |
| `GWP >= 150` | EU F-Gas Guard (Reg (EU) 2024/573) |
| `eFTI CMDS` | eFTI Guard (Reg (EU) 2020/1056) |
| `CARF Tin` | CARF-XML (OECD CARF-XML) |

## Five statutory trap notes

1. **SI 2023/817 regulation 10.** legislation.gov.uk shows regulation 10 of the Platform Operators (Due Diligence and Reporting Requirements) Regulations 2023 was omitted on 25 November 2024. Older notes that cite regulation 10 for record keeping are out of date.
2. **2027/28 benefits and the leap day.** The 2027/28 tax year runs from 6 April 2027 to 5 April 2028 and has 366 days, because it includes 29 February 2028. A mid-year car swap on 6 October 2027 splits as 183 days and 183 days, so each half is 183/366, not 182/365.
3. **Peppol `BR-CO-15`.** EN 16931 requires the invoice total with VAT to equal the total without VAT plus the total VAT amount. A one-penny rounding difference fails `BR-CO-15`.
4. **GS1 GMN check characters.** A Basic UDI-DI uses a two-character check pair calculated with ISO/IEC 7064 Mod 1021,32, not the single GS1 modulo-10 digit used on a GTIN. The GS1 General Specifications example `1987654Ad4X4bL5ttr2310c` has check pair `2K`.
5. **EU F-Gas GWP of 150 or more.** Regulation (EU) 2024/573 Annex IV applies GWP 150 bans on different dates by equipment type. From 1 January 2027 this includes several plug-in, monoblock and self-contained air-conditioning units and heat pumps, and split air-to-water systems up to 12 kW.

## Pricing

Free sample calls (no key required) · £9 PAYG · £69/mo Pro · £159/mo Bureau

PAYG is £9 one-time for 100 calls, valid 12 months. Pro and Bureau are monthly. Card and Bitcoin are available on the [pricing section](https://harmonycompliance.co.uk/#pricing).

## Signed receipts

Paid check results can include a `harmony_receipt` signed with Ed25519 and NIST ML-DSA-65. Free checks return an unsigned preview receipt. Use `verify_receipt` to verify a saved receipt.

- Public key: https://harmonycompliance.co.uk/.well-known/jwks.json
- Check a receipt: POST https://harmonycompliance.co.uk/api/verify-receipt
- How receipts work: https://harmonycompliance.co.uk/trust

Browser checks on the tool pages run in the browser, so those files are not uploaded. MCP calls send the request to the gateway for that one check. Harmony Compliance says it does not save that data and does not use it for training.

These are automated rule-based pre-flight checks. They are not legal, tax or accounting advice.

## Glama listing

This server is listed on Glama: [harmony-compliance/harmony-compliance-mcp](https://glama.ai/mcp/servers/harmony-compliance/harmony-compliance-mcp).

[![harmony-compliance/harmony-compliance-mcp MCP server](https://glama.ai/mcp/servers/harmony-compliance/harmony-compliance-mcp/badges/score.svg)](https://glama.ai/mcp/servers/harmony-compliance/harmony-compliance-mcp)

On that page you can browse the server's tools, check its quality score, and test the server online with MCP Inspector.

## Contact

[hello@harmonycompliance.co.uk](mailto:hello@harmonycompliance.co.uk) · [https://harmonycompliance.co.uk](https://harmonycompliance.co.uk)

## Licence

MIT. Copyright (c) 2026 Harmony Compliance.
