# Unusual Radiation Surge

- **Type:** Event
- **ID:** `STH_mirror_invasion.1001`
- **Listed in:** [Events > STH_mirror_invasion](https://www.stnewhorizons.org/ai/events/groups/sth-mirror-invasion.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_mirror_invasion&selectedEvent=STH_mirror_invasion.1001](https://www.stnewhorizons.org/events.html?namespace=STH_mirror_invasion&selectedEvent=STH_mirror_invasion.1001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_mirror_invasion` (faction: mirror, category: misc, 44 events)
- **Title:** Unusual Radiation Surge (text key `STH_mirror_invasion.0.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_MirrorUniverse1b` ([image](https://www.stnewhorizons.org/pictures/mirrorCrisis1b.webp))
- **Source file:** `STH_mirror_invasion_events.txt`

## Description

Subspace telescopes across the \[Root.GetName\] have detected a massive surge in zeta radiation localised around a region of space which appears to have recently generated a number of large plasma storms. This has been designated as the \[mirror_universe_portal_system_1.GetName\].

The High Council has tasked the Imperial Navy to dispatch a vessel to the anomaly.

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Has Tng Era Scenario: **no**
    - Years passed: more than 200
  - **All of:**
    - Has Tng Era Scenario: **yes**
    - Years passed: more than 65
- Set variable *"first_contact_era_crisis"* = \[object Object\]
- **Not:** Global flag *"mirror_universe_crisis"* is set
- Is United Or UFP Earth: OR Country flag *"klingon_empire"* is set OR Country flag *"tholian_assembly"* is set OR Is Cardassia Story Empire:

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
check_variable = {
    which = first_contact_era_crisis
    value < 2
}
```

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this globally as target *"mirror_universe_target"*
- Set country flag *"mirror_universe_crisis"*
- Set global flag *"mirror_universe_crisis"*
- Set country flag *"mirror_universe_target"*
- Set country flag *"first_contact_era_crisis_ongoing"* (2400 days)
- **Randomly choose one of:**
  - **75:**
    - Set variable *"first_contact_era_crisis"* = 2
  - **25:**
    - Set variable *"first_contact_era_crisis"* = 1

## Options (2)

1. Understood.
2. Skip.

## Option 1 of 2: Understood.

Button text key: `STH_mirror_invasion.0.a`

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - Galaxy Size: Lore Milky Way Galaxy Approx 3K+ Lore Star Systems 95+ Empires Star Charts Lore-Rich Static Galaxy The New Horizons Star Charts Map: The entire 4 Quadrants as shown in the official ST Star Charts inside one epic map.
  - **Then do:**
    - **Pick a random system:**
      - **Where:**
        - Star flag *"mirror_universe_kca_portal_system_2"* is set
      - Remember this globally as target *"mirror_universe_portal_system_1"*
      - **If the following is true:**
        - Target "mirror universe target" exists
      - **Then do:**
        - Ensure Klingon Cardassian Alliance Vanguard Exists: **yes**
        - **Create Starbase:**
          - Size: Terran Vanguard Base
          - Owner: Event Target:Klingon Cardassian Alliance Vanguard
          - Module: Shipyard
          - **Effect:**
            - Remember this as target *"klingonCardassianVanguardStarbase"*
        - **Starbase:**
          - Remember this as target *"terranVanguardStarbase"*
        - **Target "mirror universe target":**
          - SaveGCulture: **yes**
          - **If the following is true:**
            - **The root scope:**
              - Country flag *"klingon_empire"* is set
          - **Then do:**
            - Set Graphical Culture: Klingon
          - **Otherwise, if:**
            - **The root scope:**
              - Country flag *"cardassian_union"* is set
          - **Then do:**
            - Set Graphical Culture: Cardassian 01
          - **Repeat while:**
            - `count = 4`
            - +0.1 Create Fleet From Naval Cap
            - **The newly created fleet:**
              - Transfer ownership to: Target "klingon cardassian alliance vanguard"
              - Set Location: Event Target:KlingonCardassianVanguardStarbase
              - Set fleet flag *"klingon_cardassian_alliance_vanguard_fleet_1"*
              - Set Fleet Stance: Passive
              - Set Aggro Range Measure From: Self
              - +200 Set Aggro Range
              - Set Home Base: Event Target:KlingonCardassianVanguardStarbase
              - Transfer ownership to: Target "klingon cardassian alliance vanguard"
          - RootChangeToOrigGCulture: **yes**
        - **Target "klingon cardassian alliance vanguard":**
          - Create Klingon Cardassian Alliance Vanguard Leader 1: **yes**
          - **Every Owned Ship:**
            - **Where:**
              - The fleet exists
              - **The fleet:**
                - Fleet flag *"klingon_cardassian_alliance_vanguard_fleet_1"* is set
            - Rename to **"Klingon-Cardassian Alliance Ship"**
          - **Pick a random owned fleet:**
            - **Where:**
              - Fleet flag *"klingon_cardassian_alliance_vanguard_fleet_1"* is set
            - Assign leader: Target "klingon cardassian alliance vanguard leader"
          - **Target "mirror universe target":**
            - Remember this as target *"fleetPowerSource"*
          - Remember this as target *"fleetPowerTarget"*
          - Grab Fleet Power To Variable: **yes**
          - Scale Fleet Power To Variable: **yes**
          - **Multiply Variable:**
            - Which: TempFleetValue
            - `value = 2`
          - Trigger event [STH_utility_events.100](https://www.stnewhorizons.org/ai/events/STH_utility_events.100.md) after 3 days
  - **Otherwise:**
    - Set Spawn System Batch: Begin
    - **Random System Within Border:**
      - **Spawn System:**
        - Min Distance: at least 20
        - Max Distance: at most 50
        - Initializer: Mirror Universe Kca Portal System 1
    - Set Spawn System Batch: End
  - **Begin event chain:**
    - Event Chain: Mirror Invasion Kca Chain
    - **Target:** THIS
  - **Create a point of interest:**
    - Id: Mirror Universe Kca Spawn 1
    - Name: Investigate \[mirror_universe_portal_system_1.GetName\]
    - Desc: Recent zeta radiation bursts in this system warrant investigation.
    - Event Chain: Mirror Invasion Kca Chain
    - Location: Event Target:Mirror Universe Portal System 1
  - Trigger event [STH_mirror_invasion.2](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.2.md) after 360 days (random delay up to 90 days)
  - **For every country:**
    - **Where:**
      - Is player-controlled
      - Target "mirror universe portal system 1" exists
      - **For any owned planet where:**
        - **Distance:**
          - Source: Event Target:Mirror Universe Portal System 1
          - Max Distance: at most 150
      - **Not:** Is the same as Root
    - Trigger event [STH_mirror_invasion.1](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1.md) after 28 days (random delay up to 7 days)
  - **Pick a random system:**
    - **Where:**
      - Star flag *"mirrorCrossover"* is set
    - Remove star flag *"mirrorCrossover"*

### Triggers events

- [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1.md) (`STH_mirror_invasion.1`)
- [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.2.md) (`STH_mirror_invasion.2`)
- [`STH_utility_events.100`](https://www.stnewhorizons.org/ai/events/STH_utility_events.100.md)

### Flags set

`klingon_cardassian_alliance_vanguard_fleet_1`

## Option 2 of 2: Skip.

Button text key: `STH_mirror_invasion.0.b`

**Tooltip:** *Select this option if your stellaris is crashing whilst setting up this old event. Dev team are working to optimise it for future patches.* (key `STH_mirror_invasion.0.b.tooltip`)

### Effects

- **Pick a random system:**
  - **Where:**
    - Star flag *"mirrorCrossover"* is set
  - Remove star flag *"mirrorCrossover"*

## Triggered By (1)

Events that fire this event:

- [`STH_mirror_invasion.999`](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.999.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1.md) (`STH_mirror_invasion.1`) - from option 1
- [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.2.md) (`STH_mirror_invasion.2`) - from option 1
- [`STH_utility_events.100`](https://www.stnewhorizons.org/ai/events/STH_utility_events.100.md) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 9.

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
- depth 9: [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1001.md) (`STH_mirror_invasion.1001`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `mirror_invasion_kca_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_MirrorUniverse1b`
- **Source file:** `STH_MirrorUniverse_event_chains.txt`
- **Other events referring to it (4):** [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.0.md) (`STH_mirror_invasion.0`), [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.19.md) (`STH_mirror_invasion.19`), [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.30.md) (`STH_mirror_invasion.30`), [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1002.md) (`STH_mirror_invasion.1002`)

## Flags set by this event

`first_contact_era_crisis_ongoing`, `klingon_cardassian_alliance_vanguard_fleet_1`, `mirror_universe_crisis`, `mirror_universe_target`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
