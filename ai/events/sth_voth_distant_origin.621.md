# The Voth Withdraw

- **Type:** Event
- **ID:** `sth_voth_distant_origin.621`
- **Listed in:** [Events > sth_voth_distant_origin](https://www.stnewhorizons.org/ai/events/groups/sth-voth-distant-origin.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.621](https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.621)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_voth_distant_origin` (faction: generic, category: misc, 41 events)
- **Title:** The Voth Withdraw (text key `sth_voth_distant_origin.621.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `sth_GFX_evt_voth_origin` ([image](https://www.stnewhorizons.org/pictures/voth_origin.webp))
- **Source file:** `STH_voth_distant_origin_events.txt`

## Description

The \[From.GetName\] have abruptly suspended all remaining exchanges concerning the Voth origin question. Archives are closed, envoys are recalled, and every prior opening has been replaced with doctrinal silence. Whatever truths were once close to the surface, the Voth have chosen to bury them again.

## Trigger Conditions

The event can only fire if:

- **For any owned planet where:**
  - Has Carrier Flag: Sol Earth
- The source exists
- **Not:** Is the same as The source
- **The source:**
  - Is Voth Distant Origin Country: **yes**
  - Country flag *"sth_voth_doctrine_eternal_completed"* is set

## Options (2)

1. Let them retreat into their doctrine.
2. Preserve our own records.

## Option 1 of 2: Let them retreat into their doctrine.

Button text key: `sth_voth_distant_origin.621.a`

### Effects

- Gain Unity +100

## Option 2 of 2: Preserve our own records.

Button text key: `sth_voth_distant_origin.621.b`

### Effects

- Set country flag *"sth_earth_preserved_voth_origin_records"*
- Gain Unity +75, Society Research +250

### Flags set

`sth_earth_preserved_voth_origin_records`

## Triggered By (1)

Events that fire this event:

- [A Stable Lie](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.620.md) (`sth_voth_distant_origin.620`) - via option 1 "Doctrine endures."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Doctrine Eternal](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.600.md) (`sth_voth_distant_origin.600`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Doctrine Eternal](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.600.md) (`sth_voth_distant_origin.600`)
- depth 1: [The Silence of the Archives](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.610.md) (`sth_voth_distant_origin.610`)
- depth 2: [A Stable Lie](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.620.md) (`sth_voth_distant_origin.620`)
- depth 3: [The Voth Withdraw](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.621.md) (`sth_voth_distant_origin.621`) <- **this event**

## Flags set by this event

`sth_earth_preserved_voth_origin_records`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
