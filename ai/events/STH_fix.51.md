# STH_fix.51

- **Type:** Event
- **ID:** `STH_fix.51`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.51](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.51)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_fix` (faction: generic, category: misc, 241 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_fixes.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Abort Special Project:**
  - Type: Explore the Denorios Belt
- **Abort Special Project:**
  - Type: Explore the Denorios Belt
- **Every Ambient Object:**
  - **Where:**
    - Is Ambient Object Type: Denorios Belt Anomaly
  - Destroy Ambient Object: This
- **Pick a random system:**
  - **Where:**
    - Star flag *"bajoran_homeworld"* is set
  - **Create Ambient Object:**
    - Type: Denorios Belt Anomaly
    - Location: This
    - **Entity Offset:**
      - `min = 10`
      - `max = 20`
    - **Entity Offset Height:**
      - `min = -9`
      - `max = -11`
  - **Last Created Ambient Object:**
    - **Set Location:**
      - **Target:** event_target:bajor_sun
      - +180 Distance
      - +100 Angle
    - Set Ambient Object Flag: Denorios Belt Target

## Flags set by this event

`denorios_belt_target`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
