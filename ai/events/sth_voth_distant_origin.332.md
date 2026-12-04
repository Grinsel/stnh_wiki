# sth_voth_distant_origin.332.name

- **Type:** Event
- **ID:** `sth_voth_distant_origin.332`
- **Listed in:** [Events > sth_voth_distant_origin](https://www.stnewhorizons.org/ai/events/groups/sth-voth-distant-origin.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.332](https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.332)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_voth_distant_origin` (faction: generic, category: misc, 41 events)
- **Title:** sth_voth_distant_origin.332.name (as shown in the wiki's event list; text key `sth_voth_distant_origin.332.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_voth_city_ship_2` ([image](https://www.stnewhorizons.org/pictures/voth_city_ship_2.webp))
- **Source file:** `STH_voth_distant_origin_events.txt`

## Description

The request for deeper access has been refused. No fleets move, no ultimatum is issued, but the denial leaves a mark all the same. Among many Voth, frustration now competes with patience, and remembrance grows sharper at its edges.

## Trigger Conditions

The event can only fire if:

- Is Voth Distant Origin Country: **yes**
- Country flag *"sth_voth_path_remembrance"* is set
- Country flag *"sth_voth_distant_origin_accord_refused"* is set
- **Not:** Country flag *"sth_voth_earth_refused_remembrance"* is set

## Options (1)

1. We remember, even when others refuse.

## Option 1 of 1: We remember, even when others refuse.

Button text key: `sth_voth_distant_origin.332.a`

### Effects

- Set country flag *"sth_voth_earth_refused_remembrance"*
- Remove modifier **"Frustrated Remembrance"**
- Apply modifier **"Frustrated Remembrance"** for 3600 days
- Set variable *"sth_voth_reclamation_pressure"* = 1
- Gain Unity +100

### Flags set

`sth_voth_earth_refused_remembrance`

## Triggered By (1)

Events that fire this event:

- [The Distant Origin Accord](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.321.md) (`sth_voth_distant_origin.321`) - via option 3 "Refuse further Voth access."

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [The Great Remembering](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.300.md) (`sth_voth_distant_origin.300`); this event is at depth 5.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Great Remembering](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.300.md) (`sth_voth_distant_origin.300`)
- depth 1: [The Distant Origin Institute](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.310.md) (`sth_voth_distant_origin.310`)
- depth 2: [`sth_voth_distant_origin.319`](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.319.md)
- depth 3: [Envoys to the Cradle](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.320.md) (`sth_voth_distant_origin.320`)
- depth 4: [The Distant Origin Accord](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.321.md) (`sth_voth_distant_origin.321`)
- depth 5: [Children of the Distant Origin](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.330.md) (`sth_voth_distant_origin.330`)
- depth 5: [A Measured Exchange](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.331.md) (`sth_voth_distant_origin.331`)
- depth 5: [sth_voth_distant_origin.332.name](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.332.md) (`sth_voth_distant_origin.332`) <- **this event**

## Flags set by this event

`sth_voth_earth_refused_remembrance`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
