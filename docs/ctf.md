# CTF Arena

A separate division of the platform for Capture-The-Flag practice and competitions.

* **Practice arena** (`/ctf/practice`) – always-on challenges, solo, no time limit.
* **Competitions** (`/ctf/<slug>`) – time-boxed events with teams, dynamic scoring, hints, first blood and a freezable scoreboard.
* **All-time leaderboard** on `/ctf` (sum of base points of a player's solves).

## Hosting an event (Django admin → *CTF Arena*)
1. **CTF events → Add**: set `kind=competition`, `starts_at`/`ends_at`, optional `freeze_at`, team mode and size.
   Optionally link a `cohort` + tick *require enrollment* to restrict it to enrolled students. Tick *is published* to list it.
2. **Challenges → Add**: choose the event, category, difficulty, markdown description, points.
   * Enter the flag in the write-only **flag** field – it is stored salted + SHA-256 hashed and can't be read back. Leave it blank on edit to keep it.
   * **Dynamic scoring**: set `decay` > 0 to decay from `points` to `min_points` after `decay` solves (first solver keeps full points; everyone's score updates). `decay = 0` is static.
   * Attach files (served only to eligible players via an authenticated download), hints (with optional point cost), `release_at` for timed drops, `max_attempts` per team.
3. Publish challenges (bulk actions available). Watch `/api/ctf/events/<slug>/stats` (staff) or the *Submissions* admin during the event.
4. After the event: *CTF events → Export final scoreboard (CSV)*.

Staff can preview unpublished events/challenges. Scoreboard freeze hides solves after `freeze_at` from everyone except staff until the event ends.

## Seeding
```
python manage.py migrate
python manage.py seed_ctf          # practice arena + starter challenges
python manage.py seed_ctf --demo   # + a 7-day demo competition starting now
```
Starter flags are public (they're in the seed file) – unpublish them for production use.

## API (all under `/api/ctf`)
| Method | Path | Notes |
|---|---|---|
| GET | `/events`, `/events/<slug>` | public; detail includes `my_team` when logged in |
| POST | `/events/<slug>/register` | `{action: solo \| create(name) \| join(invite_code)}` |
| POST | `/events/<slug>/leave` | only before start |
| GET | `/events/<slug>/challenges[/<id>]` | requires login + registration (practice auto-registers) |
| POST | `…/challenges/<id>/submit` | `{flag}`; throttled (20/min/user, 8 wrong/min/challenge) |
| POST | `…/challenges/<id>/hints/<hid>/unlock` | deducts hint cost from the team score |
| GET | `…/challenges/<id>/files/<fid>` | authenticated download |
| GET | `/events/<slug>/scoreboard` | public; respects freeze |
| GET | `/leaderboard` | all-time ranking + `me` stats |
| GET | `/events/<slug>/stats` | staff only |

## Design notes
* Scores are *derived* from solves + hint unlocks on read, so decay and hint costs are always consistent. Ties break on earliest last solve.
* Every player is on a team (solo = implicit team of one), so solve/score logic is uniform. DB constraints enforce one team per user per event, one solve per team per challenge.
* Raw flags are never stored; submissions log only a SHA-256 digest, IP and verdict.
* Not yet built (see GitHub issues): dockerised per-team challenge instances, writeups, organiser UI outside Django admin, attack-defence mode.
