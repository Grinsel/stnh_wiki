# \[andromeda_pre_planet_3.GetName\] under attack

- **Type:** Event
- **ID:** `STH_andromeda.5`
- **Listed in:** [Events > STH_andromeda](https://www.stnewhorizons.org/ai/events/groups/sth-andromeda.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.5](https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andromeda` (faction: generic, category: misc, 56 events)
- **Title:** \[andromeda_pre_planet_3.GetName\] under attack (text key `STH_andromeda.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_marsAttack3` ([image](https://www.stnewhorizons.org/pictures/marsAttack3.webp))
- **Source file:** `STH_andromedan_events.txt`

## Description

Our early warning system has paid off as the tell tale signs of our attackers were found approaching the orbit of \[andromeda_pre_planet_3.GetName\]. With the planet in clear danger we must mass our fleets and defend our people.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - Is not the capital
    - **None of these:**
      - **The planet:**
        - Has Carrier Flag: Andromeda Pre Planet 1
      - **The planet:**
        - Has Carrier Flag: Planet Bajor
      - **The planet:**
        - Has Carrier Flag: Planet Coppelius
      - **The planet:**
        - Has Carrier Flag: Planet Iconia
      - **The planet:**
        - Has Carrier Flag: Planet Trill
  - Remember this globally as target *"andromeda_pre_planet_3"*
  - **The planet:**
    - Set Carrier Flag: Andromeda Pre Planet 3
- **Create a new country:**
  - Name: Mysterious Invaders
  - Type: Extradimensional
  - **Flag:**
    - **Icon:**
      - Category: Special
      - File: Extradimensional 01.Dds
    - **Background:**
      - Category: Backgrounds
      - File: Circle.Dds
    - **Colors:**
      - green
      - black
      - yellow
      - null
  - **Effect:**
    - Remember this globally as target *"extradimensional_vanguard"*
    - Set country flag *"andromeda_vanguard_attack_country"*
    - **Create Ship Design:**
      - Design: NAME Void Shaper
    - Add Ship Design: Last Created Design
    - **Create Ship Design:**
      - Design: NAME Unbidden Anchor
    - Add Ship Design: Last Created Design
    - **Create Ship Design:**
      - Design: NAME Unbidden Starbase
    - Add Ship Design: Last Created Design
    - **Every Playable Country:**
      - Establish Communications No Message: Event Target:Extradimensional Vanguard
    - **Copy Techs From:**
      - **Target:** event_target:first_federation
    - **Set Faction Hostility:**
      - **Target:** event_target:andromeda_crisis_country
      - Become hostile towards yes
- **Target "extradimensional vanguard":**
  - **Create a new fleet:**
    - Name: Mysterious Fleet
    - **Effect:**
      - Transfer ownership to: Target "extradimensional vanguard"
      - Set fleet flag *"extradimensional_vanguard_fleet"*
      - **Create a new ship:**
        - Name:
        - Design: Fallen Justice
        - Graphical Culture: Andromedan 01
        - **Effect:**
          - Set ship flag *"extradimensional_vanguard_ship"*
      - **Create a new ship:**
        - Name:
        - Design: Fallen Justice
        - Graphical Culture: Andromedan 01
        - **Effect:**
          - Set ship flag *"extradimensional_vanguard_ship"*
      - **Create a new ship:**
        - Name:
        - Design: Fallen Justice
        - Graphical Culture: Andromedan 01
        - **Effect:**
          - Set ship flag *"extradimensional_vanguard_ship"*
      - **Create a new ship:**
        - Name:
        - Design: Fallen Mercy
        - Graphical Culture: Andromedan 01
        - **Effect:**
          - Set ship flag *"extradimensional_vanguard_ship"*
      - **Set Location:**
        - **Target:** event_target:andromeda_pre_planet_3
        - +40 Distance
        - Angle:
      - Remember this as target *"extradimensional_vanguard_ship"*
- **The newly created fleet:**
  - Trigger event [STH_andromeda.2000](https://www.stnewhorizons.org/ai/events/STH_andromeda.2000.md) after 5 days

## Options (1)

1. Battle Stations.

## Option 1 of 1: Battle Stations.

Button text key: `STH_andromeda.5.a`

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - Country flag *"andromeda_pre_clue_01"* is set
  - **Then do:**
    - Trigger event [STH_andromeda.6](https://www.stnewhorizons.org/ai/events/STH_andromeda.6.md) after 10 days (random delay up to 15 days)

### Triggers events

- [There is another ship entering the battle](https://www.stnewhorizons.org/ai/events/STH_andromeda.6.md) (`STH_andromeda.6`)

## Triggered By (1)

Events that fire this event:

- [Clues found](https://www.stnewhorizons.org/ai/events/STH_andromeda.3.md) (`STH_andromeda.3`) - via option 1 "An extra-galactic threat?"

## Triggers (2)

Events this event fires:

- [There is another ship entering the battle](https://www.stnewhorizons.org/ai/events/STH_andromeda.6.md) (`STH_andromeda.6`) - from option 1
- [`STH_andromeda.2000`](https://www.stnewhorizons.org/ai/events/STH_andromeda.2000.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`)
- depth 1: [Clues found](https://www.stnewhorizons.org/ai/events/STH_andromeda.3.md) (`STH_andromeda.3`)
- depth 2: [\[andromeda_pre_planet_3.GetName\] under attack](https://www.stnewhorizons.org/ai/events/STH_andromeda.5.md) (`STH_andromeda.5`) <- **this event**

## Flags set by this event

`andromeda_vanguard_attack_country`, `extradimensional_vanguard_fleet`, `extradimensional_vanguard_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
