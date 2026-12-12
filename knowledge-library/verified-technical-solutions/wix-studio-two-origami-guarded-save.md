# Wix Studio Two — guarded cloud Origami save and stale workspace recovery

ID: WIX-ORIGAMI-CLOUD-SAVE-001
Date: 2026-12-11
Lifecycle: reviewed, active for bounded native text save reuse. Not universal site-transfer acceptance.

## Problem and diagnosis
Cloud code revision, editor revision and published site are different states. Automatic cloud code commits do not save native elements to the editor. Imports from separate working folders need not refresh the persistent root. In the independent F12 lab the root contained three pages while the editor and fresh exports contained five; importing the stale root would risk content loss. This is consistent with snapshot semantics, not a confirmed vendor defect.

## Proven solution
Use the official Wix MCP / Studio Two guide (https://www.wix.com/skills/studio-two/SKILL.md) and current authorized destination. Do not reinstall tools, rebuild widgets or repeat accepted tests without new evidence.
1. Read current project state and operation registry, identify target and current editor state. Preserve pending source and original preimage; use a fresh complete export in a separate empty directory. Never import an incomplete or stale root.
2. Apply only the authorized change using the current native component contract. Pin executable source; retain page IDs, original content, backup and manifest. Compare all protected files and confirm current editor state independently before save.
3. Use standard dependency install, lint and typecheck. Stop on unexpected changes or validation failure. Use documented ordinary import-site --site <authorized-id> -d <complete-export-directory> --json; no force, validation bypass or unauthorized deletions. Save only with owner authorization. Never publish automatically.
4. Inspect actual import transaction, changed/unchanged/deleted plan and editor revision. Require independent post-save export with expected changed values, preserved IDs and protected files; confirm visual/functional editor acceptance appropriate to the change. A command exit code alone is insufficient.
5. Record evidence, update source/registry/state. On next pass use current saved baseline and merge only pending changes; do not assume cloud root reflects a separate-folder save.

## Verification
Independent F12 draft lab: ordinary native WRichText heading, cloud Wix CLI 1.2.23 / Origami 2.50.22 / Node 24.22.1 / Yarn 4.17.0. Normal install/lint/tsc PASS, fresh presave 107/107, protected 106/106. Standard import revision 59→60, Home only, nine unchanged blocks, zero deleted, five original page IDs retained; independent saved export exact changed hash and 106/106 protected files. Owner editor screenshot confirmed changed title suffix (full title independently verified). Earlier main site rev130 demonstrates the same fresh-directory guarded pattern for a native gallery counter. Exact fixture source and full logs:
- [F12 rev60 evidence](https://github.com/oleg3479881328-code/F12/blob/6887c656129e987bf0b0ed058a5cd252342c3a/evidence/2026-12-11-independent-lab-native-text-rev60-report.json)
- [Pinned executable fixture](https://github.com/oleg3479881328-code/F12/blob/9c2f614e6595c002ee0629f9678fc50440b61ce5/experiments/2026-12-11-independent-lab-native-text-save.py)
- [F12 rev130 evidence](https://github.com/oleg3479881328-code/F12/blob/main/evidence/2026-12-11-tiled-gallery-rev130-report.json)
- [Current F12 state](https://github.com/oleg3479881328-code/F12/blob/main/PROJECT_STATE.md)
- [Native registry](https://github.com/oleg3479881328-code/F12/blob/main/docs/WIX_STUDIO_TWO_NATIVE_OPERATIONS.json)

## Bounded extension — 2026-12-11: separate renderer and editor import gates

Do not reclassify a known full local renderer panic as a universal editor-save blocker. Historical independent lab rev40 normal companion-code import succeeded after the same Vite/Rolldown formatting panic; rev44 registered Template Container and rev50 saved native composition. Official `origami import-site` runs its own lint/typecheck and code validation, independently of full local rendering. For an already authorized complete current candidate with passing mandatory validators, no changed-line build error and exact protected/rollback checks, reuse the ordinary import within the existing accepted scope. Stop failed renderer attempts; do not disable any validators, remove guard checks, force imports, or claim visual acceptance. If the import itself fails, stop at its actual diagnostic and follow the documented recovery. A separate safety refusal must never be bypassed.

New actual F12 independent lab rev62: existing Template Container extended with native Image binding using the saved Wix image serialization, lint/tsc PASS; full local renderer still failed on known Rolldown panic. Fresh complete presave 107/107, standard import code SUCCEEDED, transaction 43aea215-8815-48b7-88dc-6aa911407750, rev61→62, one existing hidden page updated, nine unchanged, zero deleted. Independent readback 102/107 exact, four scoped source changes plus regenerated manifest, native Image and four item image references retained. The underlying referenced media/crop values, editor item mutations and visual/runtime acceptance remain unverified; this is structural save evidence only, not an accepted dynamic gallery workflow. Preserve lab rev62 and do not repeat import or renderer diagnostics. Main site rev137 unchanged and previous main gallery-specific refusal unresolved.

Evidence: [rev40](https://github.com/oleg3479881328-code/F12/blob/main/evidence/2026-12-10-erc-editability-rev40-report.json), [rev44](https://github.com/oleg3479881328-code/F12/blob/main/evidence/2026-12-10-erc-containers-rev44-report.json), [rev50](https://github.com/oleg3479881328-code/F12/blob/main/evidence/2026-12-10-erc-native-composition-rev50-report.json), [rev62](https://github.com/oleg3479881328-code/F12/blob/844f00ccc928afca7923c28e901dbd7773bbca65/evidence/2026-12-11-native-template-image-rev62-save-report.json), [official import command](https://dev.wix.com/docs/wix-cli/cli-for-origami/command-reference/import-commands/origami-import-site).

## Boundaries / do not repeat
The fixture is not a parameterized generic writer; do not replay its paths or IDs on unrelated targets. Lab preview fails with Rolldown 1.4.0 / Vite 8.4.2, same in local Windows and cloud; this did not prevent guarded native text save. Main cloud preview succeeded. Local flow 2.49.0 was obsolete and updated via documented wix flows add origami to 2.50.22; export and validators passed, local preview still failed. These diagnostics are not reasons to reinstall a working cloud environment. A distinct main-site combined archive/presave action was refused by platform safety systems, exact cause unresolved. Lab success does not waive that refusal, authorize retry/bypass, or establish recovery of the main-site save. Respect all safety, backup and acceptance gates. No automatic publication. Full visual regression, renderer recovery and generic executable parameterization remain unproven.

## Applies to / triggers
Wix Studio Two cloud Origami, native page authoring, stale workspace, code-versus-editor persistence, import after machine replacement. Read before troubleshooting or saving. Official sources: https://dev.wix.com/docs/wix-cli/cli-for-origami/command-reference/import-commands/origami-import-site ; https://support.wix.com/en/article/studio-two-editor-exporting-and-importing-site-code-files .
