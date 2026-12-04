# Children of the Distant Origin

- **Type:** Event
- **ID:** `sth_voth_distant_origin.330`
- **Listed in:** [Events > sth_voth_distant_origin](https://www.stnewhorizons.org/ai/events/groups/sth-voth-distant-origin.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.330](https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.330)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_voth_distant_origin` (faction: generic, category: misc, 41 events)
- **Title:** Children of the Distant Origin (text key `sth_voth_distant_origin.330.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_voth_origin` ([image](https://www.stnewhorizons.org/pictures/voth_origin.webp))
- **Source file:** `STH_voth_distant_origin_events.txt`

## Description

The accord has done more than open laboratories and archives. It has changed how the Voth speak of themselves. The truth of the Distant Origin is no longer merely an answer to an old mystery, but the foundation of a broader civilisational renewal.

## Trigger Conditions

The event can only fire if:

- Is Voth Distant Origin Country: **yes**
- Country flag *"sth_voth_path_remembrance"* is set
- Country flag *"sth_voth_distant_origin_accord_approved"* is set
- **Not:** Country flag *"sth_voth_children_of_the_distant_origin"* is set

## Options (1)

1. Let remembrance become renewal.

## Option 1 of 1: Let remembrance become renewal.

Button text key: `sth_voth_distant_origin.330.a`

### Effects

- Set country flag *"sth_voth_children_of_the_distant_origin"*
- Remove modifier **"Children of the Distant Origin"**
- Apply modifier **"Children of the Distant Origin"** for -1 days
- Gain Society Research +300, Physics Research +150, Unity +150

### Flags set

`sth_voth_children_of_the_distant_origin`

## Triggered By (1)

Events that fire this event:

- [The Distant Origin Accord](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.321.md) (`sth_voth_distant_origin.321`) - via option 1 "Approve a joint scientific accord."

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [The Great Remembering](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.300.md) (`sth_voth_distant_origin.300`); this event is at depth 5.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Great Remembering](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.300.md) (`sth_voth_distant_origin.300`)
- depth 1: [The Distant Origin Institute](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.310.md) (`sth_voth_distant_origin.310`)
- depth 2: [`sth_voth_distant_origin.319`](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.319.md)
- depth 3: [Envoys to the Cradle](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.320.md) (`sth_voth_distant_origin.320`)
- depth 4: [The Distant Origin Accord](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.321.md) (`sth_voth_distant_origin.321`)
- depth 5: [Children of the Distant Origin](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.330.md) (`sth_voth_distant_origin.330`) <- **this event**
- depth 5: [A Measured Exchange](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.331.md) (`sth_voth_distant_origin.331`)
- depth 5: [sth_voth_distant_origin.332.name](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.332.md) (`sth_voth_distant_origin.332`)

## Flags set by this event

`sth_voth_children_of_the_distant_origin`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
