# The Fossil Discontinuity

- **Type:** Event
- **ID:** `sth_voth_distant_origin.10`
- **Listed in:** [Events > sth_voth_distant_origin](https://www.stnewhorizons.org/ai/events/groups/sth-voth-distant-origin.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.10](https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_voth_distant_origin` (faction: generic, category: misc, 41 events)
- **Title:** The Fossil Discontinuity (text key `sth_voth_distant_origin.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_voth_origin` ([image](https://www.stnewhorizons.org/pictures/voth_origin.webp))
- **Source file:** `STH_voth_distant_origin_events.txt`

## Description

Paleobiological review teams working through sealed migration archives have uncovered a troubling pattern. The earliest fossil references preserved by the Ministry do not align with the oldest habitation records carried aboard our city-ships. Some strata imply an ancestral discontinuity so large that entire eras of Voth memory must have been compressed, relocated, or deliberately obscured.

## Trigger Conditions

The event can only fire if:

- Is Voth Distant Origin Country: **yes**
- Country flag *"sth_voth_distant_origin_chain_started"* is set

## Options (3)

1. Assign more researchers to the fossil records.
2. Seal the disputed vaults and suppress the speculation.
3. Expand security patrols around the archive decks.

## Option 1 of 3: Assign more researchers to the fossil records.

Button text key: `sth_voth_distant_origin.10.a`

### Effects

- Set variable *"sth_voth_origin_truth_progress"* = 1
- Set variable *"sth_voth_remembrance_pressure"* = 1
- Gain Society Research +150
- Apply modifier **"Uneasiness in the society"** for 1800 days
- Trigger event [sth_voth_distant_origin.20](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.20.md) after 45 days (random delay up to 5 days)

### Triggers events

- [The Missing Cradle](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.20.md) (`sth_voth_distant_origin.20`)

## Option 2 of 3: Seal the disputed vaults and suppress the speculation.

Button text key: `sth_voth_distant_origin.10.b`

### Effects

- Set variable *"sth_voth_doctrine_pressure"* = 1
- Gain Unity +100
- Apply modifier **"Suppress science"** for 1800 days
- Trigger event [sth_voth_distant_origin.20](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.20.md) after 45 days (random delay up to 5 days)

### Triggers events

- [The Missing Cradle](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.20.md) (`sth_voth_distant_origin.20`)

## Option 3 of 3: Expand security patrols around the archive decks.

Button text key: `sth_voth_distant_origin.10.c`

### Effects

- Set variable *"sth_voth_reclamation_pressure"* = 1
- Gain Influence +50, Alloys +300
- Trigger event [sth_voth_distant_origin.20](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.20.md) after 45 days (random delay up to 5 days)

### Triggers events

- [The Missing Cradle](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.20.md) (`sth_voth_distant_origin.20`)

## Triggers (1)

Events this event fires:

- [The Missing Cradle](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.20.md) (`sth_voth_distant_origin.20`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [The Fossil Discontinuity](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.10.md) (`sth_voth_distant_origin.10`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Fossil Discontinuity](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.10.md) (`sth_voth_distant_origin.10`) <- **this event**
- depth 1: [The Missing Cradle](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.20.md) (`sth_voth_distant_origin.20`)
- depth 2: [The Heresy Index](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.30.md) (`sth_voth_distant_origin.30`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
