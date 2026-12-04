# Broken Mirror

- **Type:** Event
- **ID:** `STH_mirror_invasion.90`
- **Listed in:** [Events > STH_mirror_invasion](https://www.stnewhorizons.org/ai/events/groups/sth-mirror-invasion.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_mirror_invasion&selectedEvent=STH_mirror_invasion.90](https://www.stnewhorizons.org/events.html?namespace=STH_mirror_invasion&selectedEvent=STH_mirror_invasion.90)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_mirror_invasion` (faction: mirror, category: misc, 44 events)
- **Title:** Broken Mirror (text key `STH_mirror_invasion.90.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_MirrorUniverse3` ([image](https://www.stnewhorizons.org/pictures/mirrorCrisis3.webp))
- **Source file:** `STH_mirror_invasion_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The Terran Empire has been defeated, and with that defeat forced to return to their own universe. While the conflict raged and devastated large portions of the galaxy, the \[Root.GetName\] has emerged victorious, though wary of further interdimensional threats.

**Condition** (this text is used if):

- **From:**
  - Country flag *"terran_empire"* is set

## Description variant 2 of 2

The Klingon-Cardassian Alliance has been defeated, and with that defeat forced to return to their own universe. While the conflict raged and devastated large portions of the galaxy, the \[Root.GetName\] has emerged victorious, though wary of further interdimensional threats.

**Condition** (this text is used if):

- **From:**
  - Country flag *"klingon_cardassian_alliance"* is set

## Trigger Conditions

The event can only fire if:

- Country flag *"mirror_universe_target"* is set
- **From:**
  - Is AI-controlled
  - Country flag *"terran_empire"* is set OR Country flag *"klingon_cardassian_alliance"* is set

## Options (3)

1. Victory, but at what cost?
2. A glorious victory!
3. As always, \[Root.Capital.GetName\] prevails.

## Option 1 of 3: Victory, but at what cost?

Button text key: `STH_mirror_invasion.90.a`

## Option 2 of 3: A glorious victory!

Button text key: `STH_mirror_invasion.90.b`

### Effects

- **Exclusive Trigger:**
  - Country flag *"klingon_empire"* is set

## Option 3 of 3: As always, \[Root.Capital.GetName\] prevails.

Button text key: `STH_mirror_invasion.90.c`

### Effects

- **Exclusive Trigger:**
  - Is Cardassia Story Empire: **yes**

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **FROM:**
    - Destroy country: yes
  - Trigger event [STH_mirror_invasion.99](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.99.md)

## Triggered By (1)

Events that fire this event:

- [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`STH_mirror_invasion.99`](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.99.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [Bajor belongs to us](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.7.md) (`STH_occupation_situation.7`)
- depth 3: [`STH_war.9971`](https://www.stnewhorizons.org/ai/events/STH_war.9971.md)
- depth 4: [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.90.md) (`STH_mirror_invasion.90`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
