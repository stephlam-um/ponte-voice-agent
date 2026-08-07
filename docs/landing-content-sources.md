# Ponte landing content sources

This ledger keeps the landing page aligned with the current Ponte repository. `implemented` means the landing page describes the current demo or documented architecture; `planned` means it is presented as future direction; `out of scope` means it must not appear as a current Ponte capability.

| Landing claim | Ponte source | Status |
| --- | --- | --- |
| Ponte helps older adults handle public services with natural language | `README.md`, `docs/Ponte公共服務平台.md` | implemented |
| The experience accepts browser voice or text input | `README.md`, `frontend/README.md`, `docs/VOICE_AGENT.md` | implemented |
| The four supported journeys are medical appointment lookup, medical booking, cash-sharing lookup, and senior cultural activities | `README.md` | implemented |
| A write journey pauses for explicit confirmation before the mock change | `docs/VOICE_AGENT.md`, `docs/Ponte公共服務平台.md` | implemented |
| Ponte uses controlled workflows and a fixed MCP tool registry | `README.md`, `docs/VOICE_AGENT.md` | implemented |
| The demo cards name concrete registered calls such as `medical.get_my_appointments`, `medical.create_appointment`, `one_account.get_cash_sharing_plan`, and `one_account.search_elderly_activities` | `MCP/README.md`, `MCP/registry.py` | implemented |
| Recovery keeps the task and offers a safe next action | `frontend/README.md`, `docs/VOICE_AGENT.md` | implemented |
| Important operations can produce an action receipt | `docs/VOICE_AGENT.md`, `docs/Ponte公共服務平台.md` | implemented |
| The downstream services are mock-only medical, one-account, and social-welfare services | `README.md`, `docs/Ponte公共服務平台.md` | implemented |
| More controlled MCP integrations and community pilots are a credible next direction | `docs/Ponte公共服務平台.md` | planned |
| The approved existing Mexus team names, roles, and bios are retained | approved user direction; existing `mexus-site/src/components/Team.tsx` | implemented |
| Telephone hotline, IVR, no internet, no app, recycling, weather, transport, and city-memory features | `README.md` and Ponte docs do not describe these as current landing capabilities | out of scope |
| Numerical accessibility or ageing statistics | No current Ponte source was supplied for verification | out of scope |
