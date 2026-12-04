# Fluidic Parasites detected

- **Type:** Event
- **ID:** `STH_undine_story.2501`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.2501](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.2501)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** Fluidic Parasites detected (text key `STH_undine_story.2501.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undinePlanetKiller` ([image](https://www.stnewhorizons.org/pictures/undinePlanetKiller.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description

Our scans of the Fluidic Space have picked up several packs of parasitic life making their way across our space.

They represent a challenge to our dominance and must be destroyed before they can cause too much harm.

## Trigger Conditions

The event can only fire if:

- Country flag *"undine_vanguard"* is set
- Is player-controlled
- **Not:** Country flag *"fluidic_critters_stopped"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Fluid Critter 1
  - Remember this as target *"dwellers_1"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Fluid Critter 2
  - Remember this as target *"dwellers_2"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Aundine
  - Remember this as target *"dwellers_3"*
  - Set Carrier Flag: Dwellers 3
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Undine Planet
  - Remember this as target *"undine_home_target"*
- **Create a new country:**
  - Name: Fluidic Critters
  - Type: Pirate
  - **Flag:**
    - **Icon:**
      - Category: Zoological
      - File: Flag Zoological 1.Dds
    - **Background:**
      - Category: Backgrounds
      - File: 00 Solid.Dds
    - **Colors:**
      - black
      - black
      - null
      - null
  - **Effect:**
    - Remember this globally as target *"fluidic_critters"*
    - Set country flag *"fluidic_critters"*
    - Set country flag *"sth_event_country"*
    - **If the following is true:**
      - Target "undine vanguard" exists
    - **Then do:**
      - **Set Faction Hostility:**
        - Become hostile towards yes
        - **Target:** event_target:undine_vanguard
    - **Create a new fleet:**
      - Name: Fluidic Dwellers
      - **Effect:**
        - Transfer ownership to: Target "fluidic critters"
        - Set fleet flag *"undine_critters_1"*
        - **Repeat while:**
          - `count = 3`
          - **Create a new ship:**
            - Name:
            - Design: NAME Small Space Organism Zebra
        - **Repeat while:**
          - `count = 10`
          - **Create a new ship:**
            - Name:
            - Design: NAME Large Space Organism Zebra
        - +3 Set Formation Scale
        - Set Location: Event Target:Dwellers 1
        - Set Fleet Stance: Aggressive
        - Set Aggro Range Measure From: Self
        - +100 Set Aggro Range
        - Trigger event [STH_undine_story.2503](https://www.stnewhorizons.org/ai/events/STH_undine_story.2503.md)
    - **Create a new fleet:**
      - Name: Fluidic Dwellers
      - **Effect:**
        - Transfer ownership to: Target "fluidic critters"
        - Set fleet flag *"undine_critters_2"*
        - **Repeat while:**
          - `count = 3`
          - **Create a new ship:**
            - Name:
            - Design: NAME Small Space Organism Zebra
        - **Repeat while:**
          - `count = 5`
          - **Create a new ship:**
            - Name:
            - Design: NAME Large Space Organism Zebra
        - +3 Set Formation Scale
        - Set Location: Event Target:Dwellers 2
        - Set Fleet Stance: Aggressive
        - Set Aggro Range Measure From: Self
        - +100 Set Aggro Range
        - Trigger event [STH_undine_story.2503](https://www.stnewhorizons.org/ai/events/STH_undine_story.2503.md)
    - **Create a new fleet:**
      - Name: Fluidic Dwellers
      - **Effect:**
        - Transfer ownership to: Target "fluidic critters"
        - Set fleet flag *"undine_critters_3"*
        - **Repeat while:**
          - `count = 3`
          - **Create a new ship:**
            - Name:
            - Design: NAME Small Space Organism Zebra
        - **Repeat while:**
          - `count = 10`
          - **Create a new ship:**
            - Name:
            - Design: NAME Large Space Organism Zebra
        - +3 Set Formation Scale
        - Set Location: Event Target:Dwellers 3
        - Set Fleet Stance: Aggressive
        - Set Aggro Range Measure From: Self
        - +100 Set Aggro Range
        - Trigger event [STH_undine_story.2503](https://www.stnewhorizons.org/ai/events/STH_undine_story.2503.md)

## Options (1)

1. This insult cannot stand.

## Option 1 of 1: This insult cannot stand.

Button text key: `STH_undine_story.2501.a`

## Triggered By (1)

Events that fire this event:

- [`STH_undine_story.2500`](https://www.stnewhorizons.org/ai/events/STH_undine_story.2500.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`STH_undine_story.2503`](https://www.stnewhorizons.org/ai/events/STH_undine_story.2503.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_undine_story.2500`](https://www.stnewhorizons.org/ai/events/STH_undine_story.2500.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_undine_story.2500`](https://www.stnewhorizons.org/ai/events/STH_undine_story.2500.md)
- depth 1: [Fluidic Parasites detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.2501.md) (`STH_undine_story.2501`) <- **this event**
- depth 2: [`STH_undine_story.2503`](https://www.stnewhorizons.org/ai/events/STH_undine_story.2503.md)

## Flags set by this event

`fluidic_critters`, `sth_event_country`, `undine_critters_1`, `undine_critters_2`, `undine_critters_3`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
