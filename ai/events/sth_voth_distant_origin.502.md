# sth_voth_distant_origin.502

- **Type:** Event
- **ID:** `sth_voth_distant_origin.502`
- **Listed in:** [Events > sth_voth_distant_origin](https://www.stnewhorizons.org/ai/events/groups/sth-voth-distant-origin.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.502](https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.502)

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
- Country flag *"sth_voth_reclamation_ultimatum_sent"* is set
- **Not:** Country flag *"sth_voth_reclamation_cb_granted"* is set
- **Not:** Country flag *"sth_voth_cradle_reclaimed"* is set
- **Not:** Country flag *"sth_voth_cradle_denied"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Find Voth Distant Origin Earth Effect: **yes**
- **If the following is true:**
  - **Any one of:**
    - **Not:** Target "sth voth distant origin earth owner" exists
    - **None of the following:**
      - **Target "sth voth distant origin earth owner":**
        - Country flag *"sth_voth_reclamation_ultimatum_target"* is set
- **Then do:**
  - Remove country flag *"sth_voth_reclamation_ultimatum_sent"*
  - Issue Voth Reclamation Ultimatum Effect: **yes**
  - *Log: "VOTH DISTANT ORIGIN: ultimatum target drift detected, reissuing ultimatum"*

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
