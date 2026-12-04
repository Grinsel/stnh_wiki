# Broken Mirror

- **Type:** Event
- **ID:** `STH_mirror_invasion.20`
- **Listed in:** [Events > STH_mirror_invasion](https://www.stnewhorizons.org/ai/events/groups/sth-mirror-invasion.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_mirror_invasion&selectedEvent=STH_mirror_invasion.20](https://www.stnewhorizons.org/events.html?namespace=STH_mirror_invasion&selectedEvent=STH_mirror_invasion.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_mirror_invasion` (faction: mirror, category: misc, 44 events)
- **Title:** Broken Mirror (text key `STH_mirror_invasion.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:mirror_universe_portal_system_1`
- **Picture:** `sth_GFX_evt_MirrorUniverse1` ([image](https://www.stnewhorizons.org/pictures/mirrorCrisis1.webp))
- **Source file:** `STH_mirror_invasion_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

\[terran_empire_vanguard_leader.GetName\]'s promise to restrict \[terran_empire_vanguard_leader.GetHerHis\] activities to scientific research appears to have been broken, as another series of high intensity zeta radiation bursts have been detected localised around the \[mirror_universe_portal_system_1.GetName\] black hole.

The energies involved this time - coupled with unusual warp signatures from the system have prompted an urgent assessment of the situation in the area.

A military expedition had been ordered, however a transmission from \[terran_empire_vanguard_leader.GetName\]'s ship near \[mirror_universe_portal_system_1.GetName\] singularity demanding a direct channel to \[Root.GetRulerTitle\] \[Root.GetRulerName\] has overshadowed matters.

**Condition** (this text is used if):

- Country flag *"terran_empire_vanguard_leader_met"* is set
- Target "terran empire vanguard" exists
- **Target "terran empire vanguard":**
  - Is Hostile: Root

## Description variant 2 of 4

\[terran_empire_vanguard_leader.GetName\]'s fleet in the \[mirror_universe_portal_system_1.GetName\] system appear to have been the catalyst for another series of high intensity zeta radiation bursts from the black hole.

The energies involved this time - coupled with unusual warp signatures from the system have prompted an urgent assessment of the situation in the area.

A military expedition had been ordered, however a transmission from \[terran_empire_vanguard_leader.GetName\]'s ship near \[mirror_universe_portal_system_1.GetName\] singularity demanding a direct channel to \[Root.GetRulerTitle\] \[Root.GetRulerName\] has overshadowed matters.

**Condition** (this text is used if):

- Country flag *"terran_empire_vanguard_leader_met"* is set
- Target "terran empire vanguard" exists
- **Target "terran empire vanguard":**
  - **Not:** Is Hostile: Root

## Description variant 3 of 4

\[mirror_universe_escapee.GetName\]'s warning appears accurate, as another series of high intensity zeta radiation bursts have been detected localised around the \[mirror_universe_portal_system_1.GetName\] black hole.

While no survey was conducted following the previous bursts, the energies involved this time - coupled with unusual warp signatures from the system have prompted an urgent assessment of the situation in the area.

A military expedition had been ordered, however a transmission from a ship near the \[mirror_universe_portal_system_1.GetName\] singularity demanding a direct channel to \[Root.GetRulerTitle\] \[Root.GetRulerName\] has overshadowed matters.

**Condition** (this text is used if):

- Country flag *"mirror_universe_crisis_escapee_met"* is set
- **Not:** Country flag *"terran_empire_vanguard_leader_met"* is set

## Description variant 4 of 4

Another series of high intensity zeta radiation bursts have been detected localised around the \[mirror_universe_portal_system_1.GetName\] black hole.

While no survey was conducted following the previous bursts, the energies involved this time - coupled with unusual warp signatures from the system have prompted an urgent assessment of the situation in the area.

An expedition had been ordered, however a transmission from a ship near the \[mirror_universe_portal_system_1.GetName\] singularity demanding a direct channel to \[Root.GetRulerTitle\] \[Root.GetRulerName\] has overshadowed matters.

**Condition** (this text is used if):

- **None of these:**
  - Country flag *"terran_empire_vanguard_leader_met"* is set
  - Country flag *"mirror_universe_crisis_escapee_met"* is set

## Trigger Conditions

The event can only fire if:

- Target "terran empire vanguard" exists
- **None of these:**
  - Country flag *"mirror_universe_crisis_resolved_won"* is set
  - Country flag *"mirror_universe_crisis_full_invasion"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Establish Communications No Message: Event Target:Terran Empire Vanguard
- Set country flag *"mirror_universe_crisis_full_invasion"*
- Remove Point Of Interest: Mirror Universe Fed Spawn 1
- **Pick a random system:**
  - **Where:**
    - Star flag *"mirror_universe_portal_system_1"* is set
  - Remember this globally as target *"invasionSystem"*
  - **If the following is true:**
    - **Not:** starbase exists
  - **Then do:**
    - **Create Starbase:**
      - Size: Starbase (Level IV)
      - Owner: Event Target:Terran Empire Vanguard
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
      - Set Carrier Flag: Terran Empire Vanguard Beach Head
      - Remember this globally as target *"terran_empire_vanguard_beach_head"*
      - **Create Colony:**
        - Owner: Event Target:Terran Empire Vanguard
        - Species: Event Target:Terran Empire Vanguard
      - Configure Mirror Universe Beachhead: **yes**
      - Rename to **"Beach Head Alpha"**
  - **Create Ambient Object:**
    - Type: Explosion Particle Object
    - Location: Event Target:Terran Empire Vanguard Beach Head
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
- **Target "terran empire vanguard":**
  - Create Terran Empire Vanguard Ruler 1: **yes**
  - Assign leader: Target "terran empire vanguard ruler"
  - **Create a new fleet:**
    - **Effect:**
      - Transfer ownership to: Target "terran empire vanguard"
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
          - Species: Owner Species
      - Set Leader: Last Created Leader
  - **Create a new fleet:**
    - **Effect:**
      - Transfer ownership to: Target "terran empire vanguard"
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Construction Ship
      - Set Fleet Stance: Evasive
      - Set Location: Event Target:InvasionSystem.Starbase
  - Create Terran Invasion Fleet 1: **yes**
  - Apply modifier **"Mirror Universe Supply Lines"**
  - **Every Owned Ship:**
    - **Where:**
      - The fleet exists
      - **The fleet:**
        - Fleet flag *"mirror_universe_fed_fleet_vanguard_1"* is set
    - Rename to **"Terran Vanguard Ship"**
  - Trigger event [STH_mirror_invasion.92](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.92.md) after 3 days
  - **Target "terran empire vanguard":**
    - Set Country Type: Fail text
    - Set country flag *"terran_empire"*
    - Remove country flag *"terran_empire_vanguard"*
    - Remember this globally as target *"terran_empire"*
    - Gain Energy Credits +10000, Minerals +10000, Alloys +10000, Supplies +5000, Dilithium +5000, Deuterium +5000, Trained Officers +5000

## Options (1)

1. On screen.

## Option 1 of 1: On screen.

Button text key: `STH_mirror_invasion.20.a`

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - Target "terran empire vanguard leader" exists
  - **Then do:**
    - Trigger event [STH_mirror_invasion.21](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.21.md) after 2 days
  - **Otherwise:**
    - Trigger event [STH_mirror_invasion.21](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.21.md) after 2 days
  - End event chain: *"mirror_invasion_fed_chain"*

### Triggers events

- [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.21.md) (`STH_mirror_invasion.21`)

## Triggered By (2)

Events that fire this event:

- [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.0.md) (`STH_mirror_invasion.0`) - via its own effects (not a specific option)
- [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1000.md) (`STH_mirror_invasion.1000`) - via option 1 "Understood."

## Triggers (2)

Events this event fires:

- [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.21.md) (`STH_mirror_invasion.21`) - from option 1
- [`STH_mirror_invasion.92`](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.92.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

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
- depth 10: [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.20.md) (`STH_mirror_invasion.20`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `mirror_invasion_fed_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_MirrorUniverse1`
- **Source file:** `STH_MirrorUniverse_event_chains.txt`
- **Other events referring to it (3):** [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.0.md) (`STH_mirror_invasion.0`), [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.19.md) (`STH_mirror_invasion.19`), [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1000.md) (`STH_mirror_invasion.1000`)

## Flags set by this event

`mirror_universe_crisis_full_invasion`, `terran_empire`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
