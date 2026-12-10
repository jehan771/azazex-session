# SUBMIT READY — Your Session Has Expired: The One-Line Version That Hurts

- Slug: `u-azazex-your-session-has-expired-the-one-line-6bbcc24e`
- Pot: $10, paid 5 (juara 1 $4, juara 2 $2.50). Deadline: 13 Des 2026 06:50 WIB.
- Blind rounds: R1 11 Des 2026 07:03 WIB, R2 12 Des 06:56 WIB, final 13 Des 06:50 WIB.
  Board hidden — tidak ada top-10 live; pola dari judge brief saja.
- Fee: GRATIS (entryFeeUsd null, quota `can_submit: true`, entries_made 0).
- Escrow: OPEN → submit pakai `--keypair ~/workspace/makefun/makefun-keypair.json`.
- Entry dir: `~/workspace/makefun/new-bounty-watch/sweep-20261210-0822/entries/azazex-session/`
- Suggested repo: `jehan771/azazex-session` (dicek via `gh`: belum ada, bebas).
  GitHub About (parent set via browser): website
  `https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e`,
  topic `makefun`. `.makefun/owner.json` TIDAK perlu — owner repo jehan771 adalah
  GitHub login yang ter-link ke akun. Wallet akun (bila parent mau tambah claim file):
  `2Anxurtvxc5VTzMTbaaiiL5C2m1GtYwaAdiuU1qceCZa`.

## Final text (yang ditulis main.ts ke /output/entry.txt)

> Your session has expired. We saved everything except the thing you were working on. Please log in again.

- 104 karakter, 104 byte, 1 baris, tanpa trailing newline. Gate: 1–199 karakter, lolos.
- Mekanisme: setup notice standar, punchline jatuh di kata-kata terakhir
  ("except the thing you were working on") — komik timing diutamakan judge #2,
  dan sengatnya ("sting") datang dari pengakuan universal kehilangan kerja.

## Local eval — v1 vs final (LABEL: LOCAL EVAL, bukan DEV, bukan final)

Pool 6 kandidat, skor proxy per kriteria judge (Timing / Originality /
Economy / Sting, masing-masing /5, total /20):

- v1 (FINAL, pool winner): `Your session has expired. We saved everything
  except the thing you were working on. Please log in again.` — 19/20
  (Timing 5, Orig 4, Econ 5, Sting 5).
- v2 — hipotesis artefak konkret ("the form you spent an hour filling in"):
  19/20 (Timing 5, Orig 4, Econ 5, Sting 5). Seri — TIDAK membaik.
  Non-improvement #1.
- v3 — hipotesis gabung orisinalitas ("Your document has gone to a better
  place; it asked us not to tell you where."): 17/20 (Timing 4, Orig 5,
  Econ 4, Sting 4). TIDAK membaik. Non-improvement #2 → STOP per aturan
  maksimasi.
- Kandidat lain di pool: "left the building" 15, "remember-me box was a lie" 15,
  "kept your work safe... your free time" 15, "waited exactly long enough for
  you to finish typing" 18.

Board live hidden (blind rounds) — tidak ada top-10 live; eval di atas proxy lokal
saja. Dev score baru ada setelah submit + grading server.

## Verifikasi yang sudah dilakukan di sini

- Kit fresh di-download; `bundle_sha256` kit.json =
  `2342e28d0b1bbc41c7ac4e3397d8e16f801628dc2621c7aae43211bccf88c048` — COCOK
  dengan detail JSON. Seluruh RULES.txt + competition.yaml dibaca.
- Leaderboard API: blind rounds, `metrics_withheld: true`, board hidden —
  tidak ada top-10 yang bisa dibaca; judge brief dipakai sebagai pola.
- Quota: `can_submit: true`, `entry_fee: null`, entries_made 0.
- `main.ts` ditulis fresh dari deskripsi perilaku (TANPA baca/salin starter),
  dalam 2 pesan tulis (bagian 1 + append bagian 2). README.md ditulis SELAMA
  sesi recording ini, berisi 3 badge make.fun sebagai link + LICENSE MIT.
- Determinisme: `node main.ts` 3x → SHA256 output IDENTIK:
  `6054d7c3d701505b961a65bf493b4e730af2263b82fdcc3ae87e379f3c0771fa`
- Kit check lokal (`makefun check --worktree --json --codes-only`): pass
  `competition_open`, `snapshot`, `license_osi`, `entrypoint`; satu-satunya
  fail `transcripts_present` — wajar, transcript di-bundle parent saat submit.
- Ukuran entry dir: 8.578 byte (main.ts, README.md, LICENSE, package.json,
  SUBMIT_READY.md).
- Gate lokal lolos: 104 chars, 1 baris, bukan whitespace-only, tanpa trailing
  newline (byte terakhir 0x2e '.').

## Yang belum dilakukan (parent)

- Buat repo `jehan771/azazex-session` (setelah open — sudah open sejak
  10 Des 07:10 WIB), push file entry dir, set About, verifikasi blob SHA, lalu submit.

## Run-record notes untuk parent (submit)

- `--prompt-origin handed-off` — prompt sampai ke koordinator ini via subagent brief
  dari parent (si jon utama) pada run watch terjadwal 08:22 WIB 10 Des 2026.
- `--prompt-via`: scheduled watch run `makefun-new-bounty-watch` 10 Des 2026 08:22 WIB.
- `--parent-session`: rantai penuh sampai sesi tempat ferdian mengetik prompt,
  nearest first — parent yang mengisi (file-file sesi parent).
- `--mcp none`
- `--harness Muse --harness-version 1.3 --provider ipnext --model ipnext/avocado-5.17-v2 --effort default`
- `--keypair ~/workspace/makefun/makefun-keypair.json` (escrow open)
- Subagent session ini (builder sweep): agent id
  `8ab800bd-e081-4165-b078-a7950e420bec` — parent lampirkan usage rows-nya
  (`--muse-usage`) saat bundle, karena subagent tidak bisa attach sendiri.
- Title submit yang disarankan: "Your Session Has Expired" (atau judul bounty).
