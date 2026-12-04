# Death of a Symbiont

- **Type:** Event
- **ID:** `STH_trill_mechanics.102`
- **Listed in:** [Events > STH_trill_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-trill-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.102](https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.102)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_trill_mechanics` (faction: generic, category: misc, 32 events)
- **Title:** Death of a Symbiont (text key `STH_trill_mechanics.102.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_trillDeath` ([image](https://www.stnewhorizons.org/pictures/trillDeath.webp))
- **Source file:** `STH_trill_mechanics.txt`

## Description

Not every attempt to join is successful and emergency processes are full of risks, regrettably both the host and now the symbiont \[from.GetName\] have now died.

## Trigger Conditions

The event can only fire if:

- The source exists
- The source's source exists

## Options (1)

1. A tragic event.

## Option 1 of 1: A tragic event.

Button text key: `STH_trill_mechanics.102.a`

### Effects

- **The source:**
  - Set leader flag *"trill_death_cleanup"*
  - **Kill leader:**
    - Show Notification: **no**
- **The source's source:**
  - Set leader flag *"trill_death_cleanup"*
  - **Kill leader:**
    - Show Notification: **no**
- ***Behind the scenes:***
  - **Target "deadLeaderTemp":**
    - Set leader flag *"trill_death_cleanup"*
    - **Kill leader:**
      - Show Notification: **no**

### Flags set

`trill_death_cleanup`

## Triggered By (1)

Events that fire this event:

- [A joined Trill has died](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.110.md) (`STH_trill_mechanics.110`) - via option 1 "Search for a new symbiont."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [A joined Trill has died](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.110.md) (`STH_trill_mechanics.110`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [A joined Trill has died](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.110.md) (`STH_trill_mechanics.110`)
- depth 1: [Emergency Joining a Success](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.101.md) (`STH_trill_mechanics.101`)
- depth 1: [Death of a Symbiont](https://www.stnewhorizons.org/ai/events/STH_trill_mechanics.102.md) (`STH_trill_mechanics.102`) <- **this event**

## Flags set by this event

`trill_death_cleanup`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
