# End the Insurrection

- **Type:** Event
- **ID:** `STH_sona_story.25`
- **Listed in:** [Events > STH_sona_story](https://www.stnewhorizons.org/ai/events/groups/sth-sona-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.25](https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.25)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_sona_story` (faction: generic, category: story, 26 events)
- **Title:** End the Insurrection (text key `STH_sona_story.25.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_baku_battle` ([image](https://www.stnewhorizons.org/pictures/baku_battle.webp))
- **Source file:** `STH_sona_story_events.txt`

## Description

Adhar Ru'afo has moved his fleets into position to take out the enemy vessels before they can alert their people, once we have destroyed them the planet will be ours.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"insurrection_fleet"* is set
  - Set Event Locked: **no**
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"insurrection_fleet1"* is set
  - Set Event Locked: **no**

## Options (1)

1. Destroy them!

## Option 1 of 1: Destroy them!

Button text key: `STH_sona_story.25.a`

### Effects

- **Create a new country:**
  - Name: Ru'Afo'S War
  - Ship Prefix: SEV
  - Type: Enclave
  - Auto Delete: **no**
  - Species: Event Target:SonaSpecies
  - **Flag:**
    - **Icon:**
      - Category: Trek
      - File: Sona.Dds
    - **Background:**
      - Category: Backgrounds
      - File: Hexagon.Dds
    - **Colors:**
      - dark_green
      - customcolor1359
      - null
      - null
  - **Ethos:**
    - Ethic: Xenophobe
  - **Effect:**
    - Set country flag *"ruafo_war_country"*
    - Remember this globally as target *"ruafo_war_country"*
    - Set country flag *"sth_event_country"*
    - **Set Faction Hostility:**
      - Become hostile towards yes
    - Establish Communications No Message: Event Target:Baku Planet Country
    - Establish Communications No Message: Event Target:Sona Command
- **Pick a random country:**
  - **Where:**
    - Country flag *"ruafo_war_country"* is set
  - **Copy Techs From:**
    - **Target:** event_target:sona_command
  - **Set Subject Of:**
    - Who: Event Target:Sona Command
    - Preset: Vassal
- Spawn Sona Fleet 1: **yes**
- **The newly created fleet:**
  - Set fleet flag *"ruafo_war_country_fleet_1"*
- Spawn Sona Fleet 2: **yes**
- **Random Galaxy Fleet:**
  - **Where:**
    - Fleet flag *"ruafo_war_country_fleet_1"* is set
  - **Set Location:**
    - **Target:** event_target:baku_planet
    - +100 Distance
    - Angle:
  - +500 Set Aggro Range
  - Set Aggro Range Measure From: Self
- **If the following is true:**
  - Global flag *"insurrection_defend_village"* is set
- **Then do:**
  - Spawn Sona Fleet 1: **yes**
  - Spawn Sona Fleet 2: **yes**
  - Spawn Sona Fleet 2: **yes**
  - Spawn Sona Fleet 2: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"baku_planet_country"* is set
  - Trigger event [STH_sona_story.26](https://www.stnewhorizons.org/ai/events/STH_sona_story.26.md) after 1 days

### Triggers events

- [The universal greeting when you don't like someone](https://www.stnewhorizons.org/ai/events/STH_sona_story.26.md) (`STH_sona_story.26`)

### Flags set

`ruafo_war_country`, `ruafo_war_country_fleet_1`, `sth_event_country`

## Triggered By (1)

Events that fire this event:

- [Baku Village secured](https://www.stnewhorizons.org/ai/events/STH_sona_story.24.md) (`STH_sona_story.24`) - via option 1 "Destroy them!"

## Triggers (1)

Events this event fires:

- [The universal greeting when you don't like someone](https://www.stnewhorizons.org/ai/events/STH_sona_story.26.md) (`STH_sona_story.26`) - from option 1

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [`STH_sona_story.1`](https://www.stnewhorizons.org/ai/events/STH_sona_story.1.md); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_sona_story.1`](https://www.stnewhorizons.org/ai/events/STH_sona_story.1.md)
- depth 1: [Fountain of Youth](https://www.stnewhorizons.org/ai/events/STH_sona_story.2.md) (`STH_sona_story.2`)
- depth 2: [Joint Venture within the Briar Patch](https://www.stnewhorizons.org/ai/events/STH_sona_story.3.md) (`STH_sona_story.3`)
- depth 3: [The Ba'ku mission has been approved](https://www.stnewhorizons.org/ai/events/STH_sona_story.4.md) (`STH_sona_story.4`)
- depth 4: [`STH_sona_story.19`](https://www.stnewhorizons.org/ai/events/STH_sona_story.19.md)
- depth 5: [TIme to get rid of the Baku](https://www.stnewhorizons.org/ai/events/STH_sona_story.16.md) (`STH_sona_story.16`)
- depth 6: [It doesn't have to take centuries to learn](https://www.stnewhorizons.org/ai/events/STH_sona_story.20.md) (`STH_sona_story.20`)
- depth 7: [To satisfy the demands of a large one...](https://www.stnewhorizons.org/ai/events/STH_sona_story.21.md) (`STH_sona_story.21`)
- depth 8: [Escape to the mountains](https://www.stnewhorizons.org/ai/events/STH_sona_story.22.md) (`STH_sona_story.22`)
- depth 9: [Baku Village secured](https://www.stnewhorizons.org/ai/events/STH_sona_story.24.md) (`STH_sona_story.24`)
- depth 10: [End the Insurrection](https://www.stnewhorizons.org/ai/events/STH_sona_story.25.md) (`STH_sona_story.25`) <- **this event**

## Flags set by this event

`ruafo_war_country`, `ruafo_war_country_fleet_1`, `sth_event_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
