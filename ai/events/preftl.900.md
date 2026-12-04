# Splitting the Atom

- **Type:** Event
- **ID:** `preftl.900`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.900](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.900)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Splitting the Atom (text key `preftl.900.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_metropolis` ([image](https://www.stnewhorizons.org/pictures/metropolis.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Physicists from the alien civilization on \[From.Capital.GetName\] have managed to split the atom for the first time. With the discovery of nuclear fission, nuclear weapons are inevitably being produced and nuclear power plants are coming online.

The \[From.GetName\] has entered the critical phase where they suddenly possess the means to destroy their own world with the press of a button.

**Condition** (this text is used if):

- **The source -> The owner:**
  - Is not a Gestalt Consciousness

## Description variant 2 of 2

Specialized drones from the largest hive on \[From.Capital.GetName\] have managed to split the atom for the first time. With the discovery of nuclear fission, nuclear weapons are inevitably being produced and nuclear power plants are coming online.

Competing hives have been quick to replicate the feat. This is a critical time, as several autonomous collectives now possess the means to destroy their world with the press of a button.

**Condition** (this text is used if):

- **The source -> The owner:**
  - Is a Gestalt Consciousness

## Options (1)

1. A significant development.

## Option 1 of 1: A significant development.

Button text key: `preftl.900.a`

## Triggered By (1)

Events that fire this event:

- [`preftl.899`](https://www.stnewhorizons.org/ai/events/preftl.899.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 30 events linked by triggering. Chain start: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md)
- depth 1: [`preftl.899`](https://www.stnewhorizons.org/ai/events/preftl.899.md)
- depth 2: [Splitting the Atom](https://www.stnewhorizons.org/ai/events/preftl.900.md) (`preftl.900`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
