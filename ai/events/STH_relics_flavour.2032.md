# Stone of Gol

- **Type:** Event
- **ID:** `STH_relics_flavour.2032`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2032](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2032)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** Stone of Gol (text key `STH_relics_flavour.2032.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_stone_of_gol` ([image](https://www.stnewhorizons.org/pictures/stone_of_gol.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

As the team arrives in the structure it is clear that it has been emptied in a hurry, with many personal items and machinery left behind.

It seems the team was almost to the final room, but lacked the Vulcan knowledge on how to find and open the hidden doors. With the Vulcan Archeologist and the search team, the last part of the stone is found. As \[Root.GetLeaderName\] hands over the last part of the Stone of the Gol for the Vulcan Archaeologist to examine, they take it and assemble the ancient device - which remarkably begins to vibrate with power.

The archaeologist turns to the team and demands surrender, or they will use the weapon against you!

## Options (4)

1. Strike first!
2. Surrender.
3. (Archaeologist OR Vulcan Only) The three symbols represent War, Death and Peace. You know what to do.
4. (Romulan Only) Well done agent, excellent work.

## Option 1 of 4: Strike first!

Button text key: `STH_relics_flavour.2032.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **75:**
      - **Modifier:**
        - `add = 25`
        - **The leader:**
          - Has **Pacifist** ethic
      - **Modifier:**
        - `add = 50`
        - **The leader:**
          - Has **Fanatic Pacifist** ethic
      - **Modifier:**
        - `add = 25`
        - **The owner:**
          - Has **Pacifist** ethic
      - **Modifier:**
        - `add = 50`
        - **The owner:**
          - Has **Fanatic Pacifist** ethic
      - Trigger event [STH_relics_flavour.2041](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2041.md) after 2 days
    - **25:**
      - **Modifier:**
        - `add = 25`
        - **The leader:**
          - Has **Militarist** ethic
      - **Modifier:**
        - `add = 50`
        - **The leader:**
          - Has **Fanatic Militarist** ethic
      - **Modifier:**
        - `add = 25`
        - **The owner:**
          - Has **Militarist** ethic
      - **Modifier:**
        - `add = 50`
        - **The owner:**
          - Has **Fanatic Militarist** ethic
      - Trigger event [STH_relics_flavour.2042](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2042.md) after 2 days
- **The owner:**
  - End event chain: *"stone_of_gol_chain"*

### Triggers events

- [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2041.md) (`STH_relics_flavour.2041`)
- [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2042.md) (`STH_relics_flavour.2042`)

## Option 2 of 4: Surrender.

Button text key: `STH_relics_flavour.2032.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **75:**
      - **Modifier:**
        - `add = 25`
        - **The leader:**
          - Has **Pacifist** ethic
      - **Modifier:**
        - `add = 50`
        - **The leader:**
          - Has **Fanatic Pacifist** ethic
      - **Modifier:**
        - `add = 25`
        - **The owner:**
          - Has **Pacifist** ethic
      - **Modifier:**
        - `add = 50`
        - **The owner:**
          - Has **Fanatic Pacifist** ethic
      - Trigger event [STH_relics_flavour.2043](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2043.md) after 2 days
    - **25:**
      - **Modifier:**
        - `add = 25`
        - **The leader:**
          - Has **Militarist** ethic
      - **Modifier:**
        - `add = 50`
        - **The leader:**
          - Has **Fanatic Militarist** ethic
      - **Modifier:**
        - `add = 25`
        - **The owner:**
          - Has **Militarist** ethic
      - **Modifier:**
        - `add = 50`
        - **The owner:**
          - Has **Fanatic Militarist** ethic
      - Trigger event [STH_relics_flavour.2044](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2044.md) after 2 days
- **The owner:**
  - End event chain: *"stone_of_gol_chain"*

### Triggers events

- [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2043.md) (`STH_relics_flavour.2043`)
- [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2044.md) (`STH_relics_flavour.2044`)

## Option 3 of 4: (Archaeologist OR Vulcan Only) The three symbols represent War, Death and Peace. You know what to do.

Button text key: `STH_relics_flavour.2032.c`

### Shows if

The option is only shown if:

- **Any one of:**
  - **The leader:**
    - Has trait **Archaeologist** OR Is Species: Humanoid OR Leader flag *"jeanlucPicard"* is set OR Leader flag *"saavik"* is set OR Leader flag *"spock"* is set
  - **The owner:**
    - Country flag *"confederacy_of_surak"* is set OR Country flag *"vulcan_high_command"* is set OR Country flag *"united_federation_of_planets"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_relics_flavour.2045](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2045.md) after 2 days
- **The owner:**
  - End event chain: *"stone_of_gol_chain"*

### Triggers events

- [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2045.md) (`STH_relics_flavour.2045`)

## Option 4 of 4: (Romulan Only) Well done agent, excellent work.

Button text key: `STH_relics_flavour.2032.d`

### Shows if

The option is only shown if:

- **The owner:**
  - Country flag *"romulan_star_empire"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_relics_flavour.2046](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2046.md) after 2 days
- **The owner:**
  - End event chain: *"stone_of_gol_chain"*

### Triggers events

- [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2046.md) (`STH_relics_flavour.2046`)

## Triggers (6)

Events this event fires:

- [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2041.md) (`STH_relics_flavour.2041`) - from option 1
- [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2042.md) (`STH_relics_flavour.2042`) - from option 1
- [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2043.md) (`STH_relics_flavour.2043`) - from option 2
- [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2044.md) (`STH_relics_flavour.2044`) - from option 2
- [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2045.md) (`STH_relics_flavour.2045`) - from option 3
- [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2046.md) (`STH_relics_flavour.2046`) - from option 4

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2032.md) (`STH_relics_flavour.2032`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2032.md) (`STH_relics_flavour.2032`) <- **this event**
- depth 1: [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2041.md) (`STH_relics_flavour.2041`)
- depth 1: [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2042.md) (`STH_relics_flavour.2042`)
- depth 1: [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2043.md) (`STH_relics_flavour.2043`)
- depth 1: [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2044.md) (`STH_relics_flavour.2044`)
- depth 1: [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2045.md) (`STH_relics_flavour.2045`)
- depth 1: [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2046.md) (`STH_relics_flavour.2046`)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `stone_of_gol_chain`

- **Title:** none in the data
- **Counters:** `stone_of_gol_clues` (goal 3)
- **Picture:** `sth_GFX_evt_stone_of_gol`
- **Source file:** `STH_generic_event_chains.txt`
- **Other events referring to it (4):** [Vulcan Archaeologist](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2001.md) (`STH_relics_flavour.2001`), [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2010.md) (`STH_relics_flavour.2010`), [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2021.md) (`STH_relics_flavour.2021`), [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2031.md) (`STH_relics_flavour.2031`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
