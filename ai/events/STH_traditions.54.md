# Bribe Successful

- **Type:** Event
- **ID:** `STH_traditions.54`
- **Listed in:** [Events > STH_traditions](https://www.stnewhorizons.org/ai/events/groups/sth-traditions.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_traditions&selectedEvent=STH_traditions.54](https://www.stnewhorizons.org/events.html?namespace=STH_traditions&selectedEvent=STH_traditions.54)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_traditions` (faction: generic, category: misc, 22 events)
- **Title:** Bribe Successful (text key `STH_traditions.54.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ferengi_ship` ([image](https://www.stnewhorizons.org/pictures/ferengi_ship.webp))
- **Source file:** `STH_tradition_events.txt`

## Description

Never doubt the flow of the great material Continuum for it always delivers and once again it has provided. Our efforts to bribe the official in \[bribe_country_choosen_intel.GetName\] has been successful and \[bribe_leader_choosen_intel.GetName\] now has a wealth of information, we must put this to good use.

## Trigger Conditions

The event can only fire if:

- Country flag *"ferengi_alliance"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"bribe_country_choosen"* is set
  - Remember this as target *"bribe_country_choosen_intel"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"bribe_leader_choosen"* is set
  - Remember this as target *"bribe_leader_choosen_intel"*

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_traditions.54.a`

### Effects

- Gain 25 intel on Target "bribe country choosen intel"
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"bribe_leader_choosen"* is set
  - +250 Add Experience

## Triggered By (1)

Events that fire this event:

- [`STH_traditions.53`](https://www.stnewhorizons.org/ai/events/STH_traditions.53.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Every Man Has His Price](https://www.stnewhorizons.org/ai/events/STH_traditions.50.md) (`STH_traditions.50`); this event is at depth 4.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Every Man Has His Price](https://www.stnewhorizons.org/ai/events/STH_traditions.50.md) (`STH_traditions.50`)
- depth 1: [Every Man Has His Price](https://www.stnewhorizons.org/ai/events/STH_traditions.51.md) (`STH_traditions.51`)
- depth 2: [Every Man Has His Price](https://www.stnewhorizons.org/ai/events/STH_traditions.52.md) (`STH_traditions.52`)
- depth 3: [`STH_traditions.53`](https://www.stnewhorizons.org/ai/events/STH_traditions.53.md)
- depth 4: [Bribe Successful](https://www.stnewhorizons.org/ai/events/STH_traditions.54.md) (`STH_traditions.54`) <- **this event**
- depth 4: [Bribe Failed](https://www.stnewhorizons.org/ai/events/STH_traditions.55.md) (`STH_traditions.55`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
