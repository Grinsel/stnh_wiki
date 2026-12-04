# Broken Mirror

- **Type:** Event
- **ID:** `STH_mirror_invasion.30`
- **Listed in:** [Events > STH_mirror_invasion](https://www.stnewhorizons.org/ai/events/groups/sth-mirror-invasion.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_mirror_invasion&selectedEvent=STH_mirror_invasion.30](https://www.stnewhorizons.org/events.html?namespace=STH_mirror_invasion&selectedEvent=STH_mirror_invasion.30)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_mirror_invasion` (faction: mirror, category: misc, 44 events)
- **Title:** Broken Mirror (text key `STH_mirror_invasion.30.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:mirror_universe_portal_system_1`
- **Picture:** `sth_GFX_evt_MirrorUniverse1b` ([image](https://www.stnewhorizons.org/pictures/mirrorCrisis1b.webp))
- **Source file:** `STH_mirror_invasion_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

\[klingon_cardassian_alliance_vanguard_leader.GetName\]'s promise to restrict \[klingon_cardassian_alliance_vanguard_leader.GetHerHis\] activities to scientific research appears to have been broken, as another series of high intensity zeta radiation bursts have been detected localised around the \[mirror_universe_portal_system_1.GetName\].

The energies involved this time - coupled with unusual warp signatures from the system have prompted an urgent assessment of the situation in the area.

A military expedition had been ordered, however a transmission from \[klingon_cardassian_alliance_vanguard_leader.GetName\]'s ship near the edge of the \[mirror_universe_portal_system_1.GetName\] demanding a direct channel to \[Root.GetRulerTitle\] \[Root.GetRulerName\] has overshadowed matters.

**Condition** (this text is used if):

- Country flag *"klingon_cardassian_alliance_vanguard_leader_met"* is set
- Target "klingon cardassian alliance vanguard" exists
- **Target "klingon cardassian alliance vanguard":**
  - Is Hostile: Root

## Description variant 2 of 4

\[klingon_cardassian_alliance_vanguard_leader.GetName\]'s fleet in the \[mirror_universe_portal_system_1.GetName\] system appear to have been the catalyst for another series of high intensity zeta radiation bursts from the storms.

The energies involved this time - coupled with unusual warp signatures from the system have prompted an urgent assessment of the situation in the area.

A military expedition had been ordered, however a transmission from \[klingon_cardassian_alliance_vanguard_leader.GetName\]'s ship near the edge of the \[mirror_universe_portal_system_1.GetName\] demanding a direct channel to \[Root.GetRulerTitle\] \[Root.GetRulerName\] has overshadowed matters.

**Condition** (this text is used if):

- Country flag *"klingon_cardassian_alliance_vanguard_leader_met"* is set
- Target "klingon cardassian alliance vanguard" exists
- **Target "klingon cardassian alliance vanguard":**
  - **Not:** Is Hostile: Root

## Description variant 3 of 4

\[mirror_universe_escapee.GetName\]'s warning appears accurate, as another series of high intensity zeta radiation bursts have been detected localised around the \[mirror_universe_portal_system_1.GetName\].

While no survey was conducted following the previous bursts, the energies involved this time - coupled with unusual warp signatures from the system have prompted an urgent assessment of the situation in the area.

A military expedition had been ordered, however a transmission from a ship near the edge of the \[mirror_universe_portal_system_1.GetName\] demanding a direct channel to \[Root.GetRulerTitle\] \[Root.GetRulerName\] has overshadowed matters.

**Condition** (this text is used if):

- Country flag *"mirror_universe_crisis_escapee_met"* is set
- **Not:** Country flag *"klingon_cardassian_alliance_vanguard_leader_met"* is set

## Description variant 4 of 4

Another series of high intensity zeta radiation bursts have been detected localised around the \[mirror_universe_portal_system_1.GetName\].

While no survey was conducted following the previous bursts, the energies involved this time - coupled with unusual warp signatures from the system have prompted an urgent assessment of the situation in the area.

An expedition had been ordered, however a transmission from a ship near the edge of the \[mirror_universe_portal_system_1.GetName\] demanding a direct channel to \[Root.GetRulerTitle\] \[Root.GetRulerName\] has overshadowed matters.

**Condition** (this text is used if):

- **None of these:**
  - Country flag *"klingon_cardassian_alliance_vanguard_leader_met"* is set
  - Country flag *"mirror_universe_crisis_escapee_met"* is set

## Trigger Conditions

The event can only fire if:

- Target "klingon cardassian alliance vanguard" exists
- **None of these:**
  - Country flag *"mirror_universe_crisis_resolved_won"* is set
  - Country flag *"mirror_universe_crisis_full_invasion"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Establish Communications No Message: Event Target:Klingon Cardassian Alliance Vanguard
- Set country flag *"mirror_universe_crisis_full_invasion"*
- Remove Point Of Interest: Mirror Universe Kca Spawn 1
- **Pick a random system:**
  - **Where:**
    - Star flag *"mirror_universe_portal_system_1"* is set
  - Remember this globally as target *"invasionSystem"*
  - **If the following is true:**
    - **Not:** starbase exists
  - **Then do:**
    - **Create Starbase:**
      - Size: Starbase (Level IV)
      - Owner: Event Target:Klingon Cardassian Alliance Vanguard
      - Module: Shipyard
  - **Otherwise:**
    - **Starbase:**
      - Set starbase size: **Starbase (Level IV)**
  - **Spawn Planet:**
    - Class: Class M-O (Temperate)
    - `size = 20`
    - +50 Orbit Distance
    - +30 Orbit Angle Offset
    - **Init Effect:**
      - Set Carrier Flag: Klingon Cardassian Alliance Vanguard Beach Head
      - Remember this globally as target *"klingon_cardassian_alliance_vanguard_beach_head"*
      - **Create Colony:**
        - Owner: Event Target:Klingon Cardassian Alliance Vanguard
        - Species: Event Target:Klingon Cardassian Alliance Vanguard
      - Configure Mirror Universe Beachhead Kca: **yes**
      - Rename to **"Staging Post Alpha"**
      - Apply modifier **"Lush"**
  - **Create Ambient Object:**
    - Type: Explosion Particle Object
    - Location: Event Target:Klingon Cardassian Alliance Vanguard Beach Head
    - +20 Duration
    - Use 3d Location: **yes**
    - **Entity Offset:**
      - `min = 0`
      - `max = 0`
    - **Entity Offset Angle:**
      - `min = 0`
      - `max = 0`
    - **Entity Offset Height:**
      - `min = 0`
      - `max = 0`
    - Entity Scale To Size: **yes**
    - +100 Scale
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_cardassian_alliance_vanguard"* is set
  - Create Klingon Cardassian Alliance Vanguard Ruler 1: **yes**
  - Assign leader: Target "klingon cardassian alliance vanguard ruler"
  - **Create a new fleet:**
    - **Effect:**
      - Transfer ownership to: Target "klingon cardassian alliance vanguard"
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Science Ship
      - Set Fleet Stance: Evasive
      - Set Location: Event Target:InvasionSystem.Starbase
      - **The owner:**
        - **Create a new leader:**
          - Class: Scientist
          - Sub Type: Survey
          - Name:
          - Species: Owner Main Species
      - Set Leader: Last Created Leader
  - **Create a new fleet:**
    - **Effect:**
      - Transfer ownership to: Target "klingon cardassian alliance vanguard"
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Construction Ship
      - Set Fleet Stance: Evasive
      - Set Location: Event Target:InvasionSystem.Starbase
  - Apply modifier **"Mirror Universe Supply Lines"**
  - **Every Owned Ship:**
    - **Where:**
      - The fleet exists
      - **The fleet:**
        - Fleet flag *"mirror_universe_kca_fleet_vanguard_1"* is set
    - Rename to **"Klingon-Cardassian Alliance Ship"**
  - Set Country Type: Fail text
  - Set country flag *"klingon_cardassian_alliance"*
  - Remove country flag *"klingon_cardassian_alliance_vanguard"*
  - Remember this globally as target *"klingon_cardassian_alliance"*
  - Trigger event [STH_mirror_invasion.91](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.91.md) after 1 days

## Options (1)

1. On screen.

## Option 1 of 1: On screen.

Button text key: `STH_mirror_invasion.30.a`

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - Target "klingon cardassian alliance vanguard leader" exists
  - **Then do:**
    - Trigger event [STH_mirror_invasion.31](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.31.md) after 2 days
  - **Otherwise:**
    - Trigger event [STH_mirror_invasion.31](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.31.md) after 2 days
  - End event chain: *"mirror_invasion_kca_chain"*

### Triggers events

- [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.31.md) (`STH_mirror_invasion.31`)

## Triggered By (2)

Events that fire this event:

- [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.0.md) (`STH_mirror_invasion.0`) - via its own effects (not a specific option)
- [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1002.md) (`STH_mirror_invasion.1002`) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.31.md) (`STH_mirror_invasion.31`) - from option 1
- [`STH_mirror_invasion.91`](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.91.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 12.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)
- depth 6: [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`)
- depth 7: [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.12.md) (`STH_tomed.12`)
- depth 8: [`STH_utility_events.100`](https://www.stnewhorizons.org/ai/events/STH_utility_events.100.md)
- depth 9: [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1000.md) (`STH_mirror_invasion.1000`)
- depth 10: [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1.md) (`STH_mirror_invasion.1`)
- depth 11: [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.0.md) (`STH_mirror_invasion.0`)
- depth 12: [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.30.md) (`STH_mirror_invasion.30`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `mirror_invasion_kca_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_MirrorUniverse1b`
- **Source file:** `STH_MirrorUniverse_event_chains.txt`
- **Other events referring to it (4):** [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.0.md) (`STH_mirror_invasion.0`), [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.19.md) (`STH_mirror_invasion.19`), [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1001.md) (`STH_mirror_invasion.1001`), [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1002.md) (`STH_mirror_invasion.1002`)

## Flags set by this event

`klingon_cardassian_alliance`, `mirror_universe_crisis_full_invasion`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
