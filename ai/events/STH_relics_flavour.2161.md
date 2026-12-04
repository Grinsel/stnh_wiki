# Scientists Assimilated

- **Type:** Event
- **ID:** `STH_relics_flavour.2161`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2161](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2161)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** Scientists Assimilated (text key `STH_relics_flavour.2161.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgTMPEra` ([image](https://www.stnewhorizons.org/pictures/borgTMPEra.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

We have lost contact with the scientists working on the piece of Borg technology. It appears the worst has happened and they have been assimilated. They have quickly taken over a number of science vessels and converted them into Borg designs. We must stop them before they can return to the collective.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove Relic: Borg Hull Fragment
- **Create a new country:**
  - Name: Assimilated Scientists
  - Name List: Borg
  - **Civics:**
    - Civic: Assimilators
    - Civic: Functional Architecture
  - Authority: Cybernetic Hive Mind
  - **Ethos:**
    - Ethic: Fanatic Collectivist
  - Type: Borg Event
  - Auto Delete: **yes**
  - Species: Event Target:BorgSpecies
  - **Flag:**
    - **Icon:**
      - Category: Trek
      - File: Borg.Dds
    - **Background:**
      - Category: Backgrounds
      - File: 00 Solid.Dds
    - **Colors:**
      - green
      - green
      - null
      - null
  - **Effect:**
    - Set Graphical Culture: Borg 01
    - Set country flag *"sth_event_country"*
- **Pick a random country:**
  - **Where:**
    - Is Borg Empire: **yes**
  - Remember this as target *"assimilated_scientists_design_source"*
- **The newly created country:**
  - Remember this as target *"assimilated_scientists"*
  - **Create a new fleet:**
    - **Settings:**
      - Spawn Debris: **no**
      - Is Boss: **yes**
    - Name: Assimilated Vessels
    - **Effect:**
      - +0 Set Aggro Range
      - Set Fleet Stance: Aggressive
      - Set Aggro Range Measure From: Self
      - **If the following is true:**
        - Target "assimilated scientists design source" exists
      - **Then do:**
        - Transfer ownership to: Target "assimilated scientists design source"
        - **Create a new ship:**
          - Name: Assimilated Science Ship
          - Random Existing Design: Probe
          - Graphical Culture: Borg 01
          - Prefix: **no**
        - **Create a new ship:**
          - Name: Assimilated Science Ship
          - Random Existing Design: Probe
          - Graphical Culture: Borg 01
          - Prefix: **no**
        - **Create a new ship:**
          - Name: Assimilated Science Ship
          - Random Existing Design: Sphere
          - Graphical Culture: Borg 01
          - Prefix: **no**
        - Transfer ownership to: Target "assimilated scientists"
      - **Otherwise:**
        - Transfer ownership to: Target "assimilated scientists"
        - **Create a new ship:**
          - Name: Assimilated Science Ship
          - Design: Rogue Drone Ship
          - Graphical Culture: Borg 01
          - Prefix: **no**
        - **Create a new ship:**
          - Name: Assimilated Science Ship
          - Design: Rogue Drone Ship
          - Graphical Culture: Borg 01
          - Prefix: **no**
        - **Create a new ship:**
          - Name: Assimilated Science Ship
          - Design: Rogue Drone Ship
          - Graphical Culture: Borg 01
          - Prefix: **no**
      - **Set Location:**
        - **Target:** ROOT.capital_scope
        - +100 Distance
        - +100 Angle

## Options (1)

1. Engage those ships.

## Option 1 of 1: Engage those ships.

Button text key: `STH_relics_flavour.2161.a`

### Effects

- **If the following is true:**
  - Has Relic: Borg Hull Fragment
- **Then do:**
  - Remove Relic: Borg Hull Fragment

## Triggered By (1)

Events that fire this event:

- [Borg Technology Investigated](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2160.md) (`STH_relics_flavour.2160`) - via option 1 "Excellent."

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [Bajor belongs to us](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.7.md) (`STH_occupation_situation.7`)
- depth 3: [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md)
- depth 4: [`STH_borg.5000`](https://www.stnewhorizons.org/ai/events/STH_borg.5000.md)
- depth 5: [Borg Transwarp Node Discovered](https://www.stnewhorizons.org/ai/events/STH_borg.5001.md) (`STH_borg.5001`)
- depth 6: [Borg Technology Investigated](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2160.md) (`STH_relics_flavour.2160`)
- depth 7: [Scientists Assimilated](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2161.md) (`STH_relics_flavour.2161`) <- **this event**

## Flags set by this event

`sth_event_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
