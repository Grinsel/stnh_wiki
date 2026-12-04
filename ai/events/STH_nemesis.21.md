# Time to end the Reman threat

- **Type:** Event
- **ID:** `STH_nemesis.21`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.21](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.21)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** Time to end the Reman threat (text key `STH_nemesis.21.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_nemesis_events.txt`

## Description

With the decision to overrule and disregard the request from Senator Tal'Aura and the high ranking officials to discuss the plight of the Reman's in the Romulan senate, all that remains is to dispatch a fleet of the Empire's most powerful warbirds to put the Reman's back in their place once and for all.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Planet Remus
  - Remember this as target *"planet_remus_shinzon"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"shinzon"* is set
  - **Kill leader:**
    - Show Notification: **no**
- **Create a new country:**
  - Name: Shinzon'S Reman Rebellion
  - Ship Prefix: IRW
  - Type: Enclave
  - Auto Delete: **no**
  - Species: Event Target:RemanSpecies
  - **Flag:**
    - **Icon:**
      - Category: Zoological
      - File: Flag Zoological 7.Dds
    - **Background:**
      - Category: Backgrounds
      - File: Circle.Dds
    - **Colors:**
      - black
      - green
      - null
      - null
  - **Ethos:**
    - Ethic: Militarist
  - **Effect:**
    - Set country flag *"sth_event_country"*
    - Apply modifier **"Reman Free States"**
    - **Copy Techs From:**
      - **Target:** event_target:romulan_star_empire
    - Apply modifier **"A Free Romulan People"** for 5000 days
- **The newly created country:**
  - Set country flag *"shinzon_rebellion_country"*
  - Remember this globally as target *"shinzon_rebellion_country"*
  - **Set Faction Hostility:**
    - Become hostile towards yes
  - Establish Communications No Message: Event Target:Romulan Star Empire
- **Create a new fleet:**
  - Name: Shinzon'S Rebellion
  - **Settings:**
    - Can Upgrade: **no**
    - Can Disband: **no**
    - Can Change Composition: **no**
    - Can Change Leader: **no**
    - Uses Naval Capacity: **no**
- **The newly created fleet:**
  - Transfer ownership to: Target "romulan star empire"
  - **Create a new ship:**
    - Name: IRW Scimitar
    - Random Existing Design: Scimitar
    - Graphical Culture: Romulan
    - Prefix: **no**
  - **Create a new ship:**
    - Name:
    - Design: Reman Cruiser
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Cruiser
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Cruiser
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Cruiser
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Cruiser
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Destroyer
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Destroyer
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Destroyer
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Destroyer
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Destroyer
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Battleship
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Battleship
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Battleship
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Battleship
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - Transfer ownership to: Target "shinzon rebellion country"
  - **Set Location:**
    - **Target:** event_target:planet_remus_shinzon
    - +100 Distance
    - Angle:
  - **The owner:**
    - **Create a new leader:**
      - Class: Commander
      - Species: Event Target:HumanSpecies
      - Gender: Male
      - Name: Shinzon
      - +4 Skill
      - +27 Set Age
      - **Traits:**
        - Trait: Elite Admiral
        - Trait: Unyielding
      - **Effect:**
        - Change Leader Portrait: CharShinzon
  - Assign leader: last_created_leader
  - Set Fleet Stance: Aggressive
  - Set fleet flag *"shinzon_rebellion_fleet_1"*
  - +500 Set Aggro Range
  - Set Aggro Range Measure From: Self
  - Trigger event [STH_nemesis.22](https://www.stnewhorizons.org/ai/events/STH_nemesis.22.md)
- **The newly created leader:**
  - Set leader flag *"shinzon_rebel_leader"*
  - Remember this as target *"shinzon_rebel_leader"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship size is **Scimitar**
    - Is owned by Target "shinzon rebellion country"
  - Apply modifier **"Dedicated Named Vessel"** for -1 days
  - Apply modifier **"Scimitar"** for -1 days

## Options (1)

1. We have detected a small fleet heading this way.

## Option 1 of 1: We have detected a small fleet heading this way.

Button text key: `STH_nemesis.21.a`

### Effects

- Trigger event [STH_nemesis.23](https://www.stnewhorizons.org/ai/events/STH_nemesis.23.md)
- Set country flag *"shinzon_rebellion_1"*

### Triggers events

- [Message from Shinzon of Remus](https://www.stnewhorizons.org/ai/events/STH_nemesis.23.md) (`STH_nemesis.23`)

### Flags set

`shinzon_rebellion_1`

## Triggered By (1)

Events that fire this event:

- [The Reman Question](https://www.stnewhorizons.org/ai/events/STH_nemesis.20.md) (`STH_nemesis.20`) - via option 4 "Enough is enough, the Reman's must die."

## Triggers (2)

Events this event fires:

- [`STH_nemesis.22`](https://www.stnewhorizons.org/ai/events/STH_nemesis.22.md) - from the event's own effects (not a specific option)
- [Message from Shinzon of Remus](https://www.stnewhorizons.org/ai/events/STH_nemesis.23.md) (`STH_nemesis.23`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [The Reman Question](https://www.stnewhorizons.org/ai/events/STH_nemesis.20.md) (`STH_nemesis.20`)
- depth 5: [Time to end the Reman threat](https://www.stnewhorizons.org/ai/events/STH_nemesis.21.md) (`STH_nemesis.21`) <- **this event**

## Flags set by this event

`shinzon_rebel_leader`, `shinzon_rebellion_1`, `shinzon_rebellion_country`, `shinzon_rebellion_fleet_1`, `sth_event_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
