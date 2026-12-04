# Stone of Gol

- **Type:** Event
- **ID:** `STH_relics_flavour.2002`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2002](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2002)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** Stone of Gol (text key `STH_relics_flavour.2002.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:stoneofgol1Target`
- **Picture:** `sth_GFX_evt_stone_of_gol_1` ([image](https://www.stnewhorizons.org/pictures/stone_of_gol_1.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

The first part of the Stone of Gol is located on the planet Vulcan, under the guard of many monks and priests.

The archaeologist pressures us to make contact to retrieve the artifact.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Vulcan
  - Remember this as target *"stoneofgol1Target"*
  - Set Carrier Flag: Stoneofgol1Target
- **Pick a random owned planet:**
  - **Where:**
    - Is not the capital
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 50`
      - Planet class is **Class M (Tropical)**
    - **Modifier:**
      - `factor = 10`
      - Planet class is **Class M-H (Torrid)**
  - Remember this as target *"stoneofgol2Target"*
  - **The planet:**
    - Set Carrier Flag: Stoneofgol2Target

## Options (2)

1. Contact the museum.
2. The first part has already been gifted from the museum archives.

## Option 1 of 2: Contact the museum.

Button text key: `STH_relics_flavour.2002.a`

### Shows if

The option is only shown if:

- Country flag *"vulcan_high_command"* is set OR Country flag *"confederacy_of_surak"* is set

### Effects

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Stoneofgol1Target
  - Create Archaeological Site: Stone of Gol

## Option 2 of 2: The first part has already been gifted from the museum archives.

Button text key: `STH_relics_flavour.2002.b`

### Shows if

The option is only shown if:

- **None of the following:**
  - Country flag *"vulcan_high_command"* is set OR Country flag *"confederacy_of_surak"* is set

### Effects

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Stoneofgol2Target
  - Create Archaeological Site: Stone of Gol

## Triggered By (1)

Events that fire this event:

- [Vulcan Archaeologist](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2001.md) (`STH_relics_flavour.2001`) - via option 1 "We agree.", option 2 "We agree, it is our heritage."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_relics_flavour.2000`](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2000.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_relics_flavour.2000`](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2000.md)
- depth 1: [Vulcan Archaeologist](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2001.md) (`STH_relics_flavour.2001`)
- depth 2: [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2002.md) (`STH_relics_flavour.2002`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
