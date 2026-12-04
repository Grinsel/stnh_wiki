# System under raiding attack

- **Type:** Event
- **ID:** `STH_pirate.25`
- **Listed in:** [Events > STH_pirate](https://www.stnewhorizons.org/ai/events/groups/sth-pirate.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_pirate&selectedEvent=STH_pirate.25](https://www.stnewhorizons.org/events.html?namespace=STH_pirate&selectedEvent=STH_pirate.25)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_pirate` (faction: generic, category: misc, 17 events)
- **Title:** System under raiding attack (text key `STH_pirate.25.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:raiding_target_planet`
- **Picture:** `sth_GFX_evt_gornPirates` ([image](https://www.stnewhorizons.org/pictures/gornPirates.webp))
- **Source file:** `STH_pirate_events.txt`

## Description

Our refusal to back down from the threat posed by the raiding party has led to an attack on the planet \[raiding_target_planet.GetName\]. should the raiding fleet reach the planet they will begin to plunder resources. We must muster a defense and prevent these raiders from taking our resources.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Raiding Target Planet
  - Remember this as target *"raiding_target_planet"*

## Options (1)

1. Defend our Planet.

## Option 1 of 1: Defend our Planet.

Button text key: `STH_pirate.25.a`

### Effects

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Raiding Target Planet
  - **If the following is true:**
    - **For any country where:**
      - Country flag *"raiding_country_overlord"* is set
      - Country flag *"orion_free_states"* is set
  - **Then do:**
    - Create Orion Raiding Country: **yes**
    - Create Raiding Fleet: **yes**
  - **If the following is true:**
    - **For any country where:**
      - Country flag *"raiding_country_overlord"* is set
      - Country flag *"ferengi_alliance"* is set
  - **Then do:**
    - Create Ferengi Raiding Country: **yes**
    - Create Raiding Fleet: **yes**
  - **If the following is true:**
    - **For any country where:**
      - Country flag *"raiding_country_overlord"* is set
      - Country flag *"hazari_tuatara"* is set
  - **Then do:**
    - Create Hazari Raiding Country: **yes**
    - Create Raiding Fleet: **yes**
  - **If the following is true:**
    - **For any country where:**
      - Country flag *"raiding_country_overlord"* is set
      - Country flag *"hirogen_hunters"* is set
  - **Then do:**
    - Create Hirogen Raiding Country: **yes**
    - Create Raiding Fleet: **yes**
  - **If the following is true:**
    - **For any country where:**
      - Country flag *"raiding_country_overlord"* is set
      - Country flag *"gorn_empire"* is set
  - **Then do:**
    - Create Gorn Raiding Country: **yes**
    - Create Raiding Fleet: **yes**
  - **If the following is true:**
    - **For any country where:**
      - Country flag *"raiding_country_overlord"* is set
      - Country flag *"lyran_star_empire"* is set
  - **Then do:**
    - Create Lyran Raiding Country: **yes**
    - Create Raiding Fleet: **yes**
  - **If the following is true:**
    - **For any country where:**
      - Country flag *"raiding_country_overlord"* is set
      - Country flag *"nausicaan_tribes"* is set
  - **Then do:**
    - Create Nausicaan Raiding Country: **yes**
    - Create Raiding Fleet: **yes**
  - **If the following is true:**
    - **For any country where:**
      - Country flag *"raiding_country_overlord"* is set
      - Country flag *"kazon_sects"* is set
  - **Then do:**
    - Create Kazon Raiding Country: **yes**
    - Create Raiding Fleet: **yes**
  - **The newly created fleet:**
    - Set Fleet Bombardment Stance: Raiding Wholesale
    - **Auto Move To Planet:**
      - **Target:** event_target:raiding_target_planet
      - Clear Auto Move On Arrival: **no**

## Triggered By (1)

Events that fire this event:

- [Raiders Detected approaching \[raiding_target_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_pirate.22.md) (`STH_pirate.22`) - via option 2 "Battle Stations."

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`STH_pirate.20`](https://www.stnewhorizons.org/ai/events/STH_pirate.20.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_pirate.20`](https://www.stnewhorizons.org/ai/events/STH_pirate.20.md)
- depth 1: [Our raiders grow restless](https://www.stnewhorizons.org/ai/events/STH_pirate.21.md) (`STH_pirate.21`)
- depth 2: [Raiders Detected approaching \[raiding_target_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_pirate.22.md) (`STH_pirate.22`)
- depth 3: [Raid Target Surrenders](https://www.stnewhorizons.org/ai/events/STH_pirate.23.md) (`STH_pirate.23`)
- depth 3: [Raid Target willing to fight](https://www.stnewhorizons.org/ai/events/STH_pirate.24.md) (`STH_pirate.24`)
- depth 3: [System under raiding attack](https://www.stnewhorizons.org/ai/events/STH_pirate.25.md) (`STH_pirate.25`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
