# Finders Keepers

- **Type:** Event
- **ID:** `espionage.1050`
- **Listed in:** [Events > espionage](https://www.stnewhorizons.org/ai/events/groups/espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1050](https://www.stnewhorizons.org/events.html?namespace=espionage&selectedEvent=espionage.1050)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `espionage` (faction: generic, category: misc, 33 events)
- **Title:** Finders Keepers (text key `espionage.1050.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `nemesis_espionage_events.txt`

## Description

A particularly observant operative in the \[finderskeepers_country.GetName\] has laid their \[root.species.GetHandNamePlural\] on part of a \[finderskeepers_country.GetAdj\] encryption key. It would seem a careless \[finderskeepers_country.GetSpeciesName\] Politician mislaid the device whilst commuting.

This bodes well enough for our operations in the \[finderskeepers_country.GetName\], but our study of the device's unique design has revealed novel insights for our general approach to Codebreaking.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"recently_received_finderskeepers"* is set
- Has Active Spynetwork: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Not:** Target "finderskeepers country" exists
- **Then do:**
  - **Pick a random spy network:**
    - **Where:**
      - **The owner:**
        - Is the same as The root scope
      - Is Spynetwork Level: more than 0
      - **Target:**
        - Country type is **Fail text**
        - Is a regular empire
        - **Not:** Is the same as The root scope
    - **Target:**
      - Remember this as target *"finderskeepers_country"*
- Set country flag *"recently_received_finderskeepers"* (2520 days)

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

### Effects

- **The root scope:**
  - Apply modifier **"Found Encryption Key"** for 720 days

## Triggered By (2)

Events that fire this event:

- [`espionage.2`](https://www.stnewhorizons.org/ai/events/espionage.2.md) - via its own effects (not a specific option)
- [Stray Communiqué](https://www.stnewhorizons.org/ai/events/espionage.1060.md) (`espionage.1060`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[root.GetSabotagedStarbaseTitle\]](https://www.stnewhorizons.org/ai/events/STH_operation.2005.md) (`STH_operation.2005`)
- depth 1: [\[root.GetSabotagedStarbaseTitle\] in the \[sabotaged_starbase_system.GetName\] System!](https://www.stnewhorizons.org/ai/events/STH_operation.2010.md) (`STH_operation.2010`)
- depth 2: [A Surprise Catch](https://www.stnewhorizons.org/ai/events/espionage.1040.md) (`espionage.1040`)
- depth 3: [`espionage.2`](https://www.stnewhorizons.org/ai/events/espionage.2.md)
- depth 4: [Finders Keepers](https://www.stnewhorizons.org/ai/events/espionage.1050.md) (`espionage.1050`) <- **this event**

## Flags set by this event

`recently_received_finderskeepers`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
