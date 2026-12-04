# The Phage

- **Type:** Event
- **ID:** `STH_caretaker.90`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.90](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.90)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** The Phage (text key `STH_caretaker.90.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_thePhageProject1` ([image](https://www.stnewhorizons.org/pictures/thePhageProject1.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

One of the species first encountered in the Delta Quadrant were the Vidiians, a species ravaged by a deadly virus called the Phage, whilst we were unable to help them at the time we now believe we have the capability to offer them assistance with a cure. Any contact with this desperate race carries huge risk, but can we morally turn our backs on those in need of aid?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **For any country where:**
    - Country flag *"vidiian_sodality"* is set
    - **Not:** Global flag *"phageCure"* is set
- **Then do:**
  - Remember this as target *"vidiian_species_1"*
  - **The owner:**
    - **Enable special project:**
      - Name: The Search for a Cure
      - Location: Root.Capital Scope
      - Owner: Root
- **Otherwise:**
  - Trigger event [STH_caretaker.92](https://www.stnewhorizons.org/ai/events/STH_caretaker.92.md)

## Options (1)

1. Refuse to help them.

## Option 1 of 1: Refuse to help them.

Button text key: `STH_caretaker.90.a`

### Effects

- **If the following is true:**
  - Country flag *"romulan_star_empire"* is set OR Country flag *"cardassian_union"* is set
- **Then do:**
  - **Randomly choose one of:**
    - **70:**
      - Trigger event [STH_caretaker.100](https://www.stnewhorizons.org/ai/events/STH_caretaker.100.md) after 360 days (random delay up to 100 days)
    - **30:**
      - Trigger event [STH_caretaker.150](https://www.stnewhorizons.org/ai/events/STH_caretaker.150.md) after 360 days (random delay up to 100 days)

### Triggers events

- [Cold Fires](https://www.stnewhorizons.org/ai/events/STH_caretaker.100.md) (`STH_caretaker.100`)
- [Equinox](https://www.stnewhorizons.org/ai/events/STH_caretaker.150.md) (`STH_caretaker.150`)

## Triggered By (2)

Events that fire this event:

- [The Scorpion - The escape](https://www.stnewhorizons.org/ai/events/STH_caretaker.83.md) (`STH_caretaker.83`) - via option 1 "The adventure continues."
- [The Scorpion - The escape](https://www.stnewhorizons.org/ai/events/STH_caretaker.84.md) (`STH_caretaker.84`) - via option 1 "The adventure continues."

## Triggers (3)

Events this event fires:

- [The Phage](https://www.stnewhorizons.org/ai/events/STH_caretaker.92.md) (`STH_caretaker.92`) - from the event's own effects (not a specific option)
- [Cold Fires](https://www.stnewhorizons.org/ai/events/STH_caretaker.100.md) (`STH_caretaker.100`) - from option 1
- [Equinox](https://www.stnewhorizons.org/ai/events/STH_caretaker.150.md) (`STH_caretaker.150`) - from option 1

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 12.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`)
- depth 1: [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`)
- depth 2: [Aunt Adah's Farm](https://www.stnewhorizons.org/ai/events/STH_caretaker.11.md) (`STH_caretaker.11`)
- depth 3: [An intervention](https://www.stnewhorizons.org/ai/events/STH_caretaker.13.md) (`STH_caretaker.13`)
- depth 4: [A debt that can never be repaid](https://www.stnewhorizons.org/ai/events/STH_caretaker.14.md) (`STH_caretaker.14`)
- depth 5: [`STH_caretaker.15`](https://www.stnewhorizons.org/ai/events/STH_caretaker.15.md)
- depth 6: [Incoming Transmission from \[delta_quadrant_hostile_1.GetSpeciesName\].](https://www.stnewhorizons.org/ai/events/STH_caretaker.16.md) (`STH_caretaker.16`)
- depth 7: [`STH_caretaker.21`](https://www.stnewhorizons.org/ai/events/STH_caretaker.21.md)
- depth 8: [Ship Destroyed](https://www.stnewhorizons.org/ai/events/STH_caretaker.1000.md) (`STH_caretaker.1000`)
- depth 9: [Cold Fires - A New Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.102.md) (`STH_caretaker.102`)
- depth 10: [Cold Fires - A New Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.101.md) (`STH_caretaker.101`)
- depth 11: [Cold Fires](https://www.stnewhorizons.org/ai/events/STH_caretaker.100.md) (`STH_caretaker.100`)
- depth 12: [The Phage](https://www.stnewhorizons.org/ai/events/STH_caretaker.90.md) (`STH_caretaker.90`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
