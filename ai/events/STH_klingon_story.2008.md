# Khitomer: Attack in progress

- **Type:** Event
- **ID:** `STH_klingon_story.2008`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2008](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2008)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Khitomer: Attack in progress (text key `STH_klingon_story.2008.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_space_debris` ([image](https://www.stnewhorizons.org/pictures/space_debris.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

Sir, our fleet in the Khitomer system have arrived just in time to catch the perpetrators in the act. It appears a fleet of Romulan warships are preparing for a fresh assault against the surface. The ships match no known Imperial warbirds, which could suggest they belong to the infamous Tal Shiar, if this is the case the Romulan senate will deny all knowledge of the attack. Our forces are in position to help repel the attack, but this will endanger \[Root\] lives and possibly future relations with the Romulan Star Empire. Failing to help will be seen as an act of dishonour by the Klingons.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Khitomer Planet
  - Remember this globally as target *"khitomer_planet_spawn1"*
- Set country flag *"khitomer_attack_arrived"*
- **Create a new species:**
  - Name: Rogue Tal'Shiar
  - Class: Humanoid
  - Portrait: Romulan
  - Traits:
  - Namelist: Romulan
- **Last Created Species:**
  - Remember this globally as target *"romTalShiarSpecies"*
- **Create a new country:**
  - Name: 'Rogue' Tal'Shiar Agents
  - Ship Prefix: IRW
  - Type: Enclave
  - Auto Delete: **no**
  - Species: Event Target:RomTalShiarSpecies
  - **Flag:**
    - **Icon:**
      - Category: Zoological
      - File: Flag Zoological 8.Dds
    - **Background:**
      - Category: Backgrounds
      - File: Circle.Dds
    - **Colors:**
      - green
      - black
      - null
      - null
  - **Ethos:**
    - Ethic: Militarist
  - **Effect:**
    - Set country flag *"sth_event_country"*
- **The newly created country:**
  - Set country flag *"rogue_talshiar_agents"*
  - Remember this as target *"rogue_talshiar_agents"*
  - **Set Faction Hostility:**
    - Become hostile towards yes
- **Create a new fleet:**
  - Name: Tal'Shiar Fleet
  - **Settings:**
    - Can Upgrade: **no**
    - Can Disband: **no**
    - Can Change Composition: **no**
    - Can Change Leader: **no**
    - Uses Naval Capacity: **no**
  - **Effect:**
    - Set fleet flag *"rogue_talshiar_fleet"*
- **The newly created fleet:**
  - Transfer ownership to: Target "rogue talshiar agents"
  - **Create a new ship:**
    - Name:
    - Design: Tal'Shiar D'Deridex
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tal'Shiar D'Deridex
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tal'Shiar D'Deridex
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Valdore-Class Special Mission
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Valdore-Class Special Mission
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tal'Shiar T'Dair
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tal'Shiar T'Dair
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tal'Shiar T'Dair
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tal'Shiar T'Dair
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tal'Shiar T'Dair
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tal'Shiar T'Dair
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tal'Shiar T'Dair
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tal'Shiar T'Dair
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tal'Shiar T'Dair
    - Prefix: **yes**
  - **Set Location:**
    - **Target:** event_target:khitomer_planet_spawn1
    - +100 Distance
    - Angle:
  - **The owner:**
    - **Create a new leader:**
      - Class: Commander
      - Species: Event Target:RomulanSpecies
      - Name: Tokath
      - Skill:
  - Assign leader: last_created_leader
  - Trigger event [STH_klingon_story.2009](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2009.md)

## Options (2)

1. Defend the Colony.
2. Withdraw from the conflict.

## Option 1 of 2: Defend the Colony.

Button text key: `STH_klingon_story.2008.a`

### Effects

- Set global flag *"khitomer_crisis_fleet_defend_colony"*

### Flags set

`khitomer_crisis_fleet_defend_colony`

## Option 2 of 2: Withdraw from the conflict.

Button text key: `STH_klingon_story.2008.b`

### Effects

- Set global flag *"khitomer_crisis_fleet_klingon_victory"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"rogue_talshiar_agents"* is set
  - **Set Faction Hostility:**
    - **Target:** event_target:rescueCountry
    - Become hostile towards no

### Flags set

`khitomer_crisis_fleet_klingon_victory`

## Triggers (1)

Events this event fires:

- [`STH_klingon_story.2009`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2009.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Khitomer: Attack in progress](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2008.md) (`STH_klingon_story.2008`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Khitomer: Attack in progress](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2008.md) (`STH_klingon_story.2008`) <- **this event**
- depth 1: [`STH_klingon_story.2009`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2009.md)

## Flags set by this event

`khitomer_attack_arrived`, `khitomer_crisis_fleet_defend_colony`, `khitomer_crisis_fleet_klingon_victory`, `rogue_talshiar_agents`, `rogue_talshiar_fleet`, `sth_event_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
