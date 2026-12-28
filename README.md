# Harmony Compliance MCP

One connection for AI agents and developer tools to the Harmony Compliance gateway: 34 rule-based UK, EU and global compliance tools, each able to return an Ed25519 signed receipt.

Endpoint: `https://harmonycompliance.co.uk/mcp` (streamable HTTP, JSON-RPC 2.0)

The gateway lists 27 MCP tools. Plain-English fixes for common error codes are at [harmonycompliance.co.uk/errors](https://harmonycompliance.co.uk/errors).

This repository is a thin client only. It forwards MCP messages to the hosted gateway. It does not contain the compliance engines or rule packs.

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

## Gateway tools

| Tool | What it does |
| --- | --- |
| `list_compliance_engines` | Lists the compliance engines, their URLs and tool names. |
| `list_engine_tools` | Lists one engine's tools and input schemas. |
| `call_engine_tool` | Runs one tool on one engine and returns that engine's result. |
| `check_all_access_key` | Reports whether the key on the request is active. Does not use a credit. |

Engine tools can also be called by their own name, or as `<engine-id>/<tool>`.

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

PAYG is £9 one-time for 1,000 calls, valid 12 months. Pro and Bureau are monthly. Card and Bitcoin are available on the [pricing section](https://harmonycompliance.co.uk/#pricing).

## Signed receipts

Successful MCP tool results can include a `harmony_receipt` signed with Ed25519.

- Public key: https://harmonycompliance.co.uk/.well-known/jwks.json
- Check a receipt: POST https://harmonycompliance.co.uk/api/verify-receipt
- How receipts work: https://harmonycompliance.co.uk/trust

Browser checks on the tool pages run in the browser, so those files are not uploaded. MCP calls send the request to the gateway for that one check. Harmony Compliance says it does not save that data and does not use it for training.

These are automated rule-based pre-flight checks. They are not legal, tax or accounting advice.

## Glama listing

This server is listed on Glama: [harmony-compliance/harmony-compliance-mcp](https://glama.ai/mcp/servers/harmony-compliance/harmony-compliance-mcp).

[![harmony-compliance/harmony-compliance-mcp MCP server](https://glama.ai/mcp/servers/harmony-compliance/harmony-compliance-mcp/badges/score.svg)](https://glama.ai/mcp/servers/harmony-compliance/harmony-compliance-mcp)
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-harmony-compliance-harmony-compliance-mcp-d919d71e/badge.svg)](https://www.tensorblock.co/mcp/servers/github-harmony-compliance-harmony-compliance-mcp-d919d71e)


On that page you can browse the server's tools, check its quality score, and test the server online with MCP Inspector.

## Contact

[hello@harmonycompliance.co.uk](mailto:hello@harmonycompliance.co.uk) · [https://harmonycompliance.co.uk](https://harmonycompliance.co.uk)

## Licence

MIT. Copyright (c) 2026 Harmony Compliance.
