# sth_voth_distant_origin.996

- **Type:** Event
- **ID:** `sth_voth_distant_origin.996`
- **Listed in:** [Events > sth_voth_distant_origin](https://www.stnewhorizons.org/ai/events/groups/sth-voth-distant-origin.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.996](https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.996)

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
- **Not:** Country flag *"sth_voth_distant_origin_earth_revealed"* is set
- **None of the following:**
  - **Country Has Situation:**
    - SITUATION: Distant Origin Expedition

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_voth_distant_origin_expedition_started"*
- **Start Situation:**
  - Type: Distant Origin Expedition
  - **Target:** root.capital_scope
- *Log: "VOTH DISTANT ORIGIN: debug-started fallback expedition situation"*

## Flags set by this event

`sth_voth_distant_origin_expedition_started`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
