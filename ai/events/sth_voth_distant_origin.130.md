# sth_voth_distant_origin.130

- **Type:** Event
- **ID:** `sth_voth_distant_origin.130`
- **Listed in:** [Events > sth_voth_distant_origin](https://www.stnewhorizons.org/ai/events/groups/sth-voth-distant-origin.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.130](https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.130)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `sth_voth_distant_origin` (faction: generic, category: misc, 41 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_voth_distant_origin_events.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Is Voth Distant Origin Country: **yes**
  - **Not:** Voth Distant Origin Earth Is Revealed:

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Current Situation Approach: Scientific Reconstruction
- **Then do:**
  - **The owner:**
    - Gain Energy Credits -100, Society Research -120, Physics Research -60
- **Otherwise, if:**
  - Current Situation Approach: Logistical Mobilisation
- **Then do:**
  - **The owner:**
    - Gain Energy Credits -150, Minerals -100, Food -50
- **Otherwise, if:**
  - Current Situation Approach: Security Escort
- **Then do:**
  - **The owner:**
    - Gain Energy Credits -75, Alloys -90

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
