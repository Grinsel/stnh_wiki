# The Great Pyramid

- **Type:** Event
- **ID:** `preftl_espionage.1160`
- **Listed in:** [Events > preftl_espionage](https://www.stnewhorizons.org/ai/events/groups/preftl-espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1160](https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1160)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl_espionage` (faction: generic, category: misc, 21 events)
- **Title:** The Great Pyramid (text key `observation.3135.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:great_pyramid_planet`
- **Picture:** `GFX_evt_burning_settlement` ([image](https://www.stnewhorizons.org/pictures/burning_settlement.webp))
- **Source file:** `first_contact_dlc_espionage_events.txt`

## Description

The chaos on \[great_pyramid_planet.GetName\] has at last reached a lull, revealing the full extent of our team's catastrophic intervention.

In a short span of time, large parts of the population broke out into all-out religious war - a direct consequence of the fleeting visitation by a figure they call 'the Skyborn One'. Arguments turned to violence when one of the warring factions constructed another pyramid to their new deity. Many \[great_pyramid_country.GetSpeciesNamePlural\] perished in the resulting deadly schism.

## Trigger Conditions

The event can only fire if:

- Target "great pyramid planet" exists
- Target "great pyramid spynetwork" exists

## Options (3)

1. Curses!
2. Curses!
3. Curses!

## Option 1 of 3: Curses!

Button text key: `CURSES`

### Effects

- **Exclusive Trigger:**
  - **Target "great pyramid planet":**
    - **Count Owned Pop Amount:**
      - Count: fewer than 2
- Small Fixed Influence Cost: **yes**

## Option 2 of 3: Curses!

Button text key: `CURSES`

**Tooltip:** *200 Pops on \[great_pyramid_planet.GetName\] are killed.* (key `observation.3136.a.tooltip`)

### Effects

- **Exclusive Trigger:**
  - **Target "great pyramid planet":**
    - **Count Owned Pop Amount:**
      - Count: more than 3
- Small Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Target "great pyramid planet":**
    - **Random Owned Pop Group:**
      - Kill Single Pop: **yes**
    - **Random Owned Pop Group:**
      - Kill Single Pop: **yes**

## Option 3 of 3: Curses!

Button text key: `CURSES`

**Tooltip:** *100 Pops on \[great_pyramid_planet.GetName\] are killed.* (key `observation.3136.b.tooltip`)

### Shows if

The option is only shown if:

- **Target "great pyramid planet":**
  - **Count Owned Pop Amount:**
    - Count: at most 3

### Effects

- Small Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **Target "great pyramid planet":**
    - Apply modifier **"The Skyborn War"** for 720 days
    - Build: **Great Pyramid**
    - **Random Owned Pop Group:**
      - Kill Single Pop: **yes**

## After Effects

Executed after the player has picked an option (whichever it is):

- **Target "great pyramid planet":**
  - Apply modifier **"The Skyborn War"** for 720 days
  - Build: **Great Pyramid**

## Triggered By (1)

Events that fire this event:

- [The Great Pyramid](https://www.stnewhorizons.org/ai/events/preftl_espionage.1155.md) (`preftl_espionage.1155`) - via option 1 "That's certainly one way to make history!", option 3 "Let us hope they forget all about it?"

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`preftl_espionage.1150`](https://www.stnewhorizons.org/ai/events/preftl_espionage.1150.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`preftl_espionage.1150`](https://www.stnewhorizons.org/ai/events/preftl_espionage.1150.md)
- depth 1: [The Great Pyramid](https://www.stnewhorizons.org/ai/events/preftl_espionage.1155.md) (`preftl_espionage.1155`)
- depth 2: [The Great Pyramid](https://www.stnewhorizons.org/ai/events/preftl_espionage.1160.md) (`preftl_espionage.1160`) <- **this event**
- depth 2: [The Great Pyramid](https://www.stnewhorizons.org/ai/events/preftl_espionage.1165.md) (`preftl_espionage.1165`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
