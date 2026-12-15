# ChatGPT Wix — multiple selectable account connections

Type: workflow lesson; review status: candidate for broader reuse. Evidence date: 2026-12-15.

## Problem
Work on a Wix site transferred to another owner without leaving the existing ChatGPT project conversation or disconnecting the original Wix connection.

## Verified pattern
The user added a second Wix account connection to the same ChatGPT account. The official Wix connector subsequently exposed two separately selectable connection labels. Explicit account selection was supported for ListWixSites and GetSiteContext; both list calls and a specific site context read via the new connection succeeded. This preserves conversation context and enables explicit account selection without reinstalling the connector.

## Evidence and limits
See [F12 read-only evidence](https://github.com/oleg3479881328-code/F12/blob/24e70a32a63555187050fbfa6c8c1b2050ae37f1/evidence/2026-12-15-wix-dual-account-readonly-verification.md). Both connections returned the same site inventory, so independent principal identity/isolation is not established. Write permissions, Origami export/import/save and generalization to other connectors are not verified. Do not assume ownership from site visibility. Resolve current account selectors from live connector schema; verify target and intended account before authorized writes. Do not store credentials or session handles. Existing safe-write standards apply.
