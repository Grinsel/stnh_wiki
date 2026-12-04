# sth_voth_distant_origin.90

- **Type:** Event
- **ID:** `sth_voth_distant_origin.90`
- **Listed in:** [Events > sth_voth_distant_origin](https://www.stnewhorizons.org/ai/events/groups/sth-voth-distant-origin.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.90](https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.90)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_voth_distant_origin` (faction: generic, category: misc, 41 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_voth_distant_origin_events.txt`

## Trigger Conditions

The event can only fire if:

- Is Voth Distant Origin Country: **yes**
- Country flag *"sth_voth_distant_origin_chain_started"* is set
- **Not:** Voth Distant Origin Earth Is Revealed:

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Voth Distant Origin Any Reveal Gate: **yes**
- **Then do:**
  - Reveal Voth Distant Origin Earth Effect: **yes**
- **Otherwise:**
  - **If the following is true:**
    - Voth Distant Origin Expedition Can Start: **yes**
  - **Then do:**
    - Start Voth Distant Origin Expedition Effect: **yes**
  - Trigger event [sth_voth_distant_origin.90](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.90.md) after 180 days (random delay up to 30 days)

## Triggered By (1)

Events that fire this event:

- [`sth_voth_distant_origin.90`](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.90.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`sth_voth_distant_origin.90`](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.90.md) - from the event's own effects (not a specific option)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
