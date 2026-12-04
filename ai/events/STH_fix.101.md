# STH_fix.101

- **Type:** Event
- **ID:** `STH_fix.101`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.101](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.101)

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

- **For every country:**
  - **Where:**
    - Country type is **Drone** OR Country type is **Crystal** OR Country type is **Pirate** OR Country type is **Amoeba** OR Country type is **Cloud**
  - **For every owned fleet:**
    - **Where:**
      - Ship class is **Military Ship**
      - **Any one of:**
        - Is owned by Target "cloud country"
        - Is owned by Target "pirate country"
        - Is owned by Target "drone country"
        - Is owned by Target "amoeba country"
        - Is owned by Target "crystal country"
        - Is owned by Target "hirogen country"
    - *Log: "\[this.GetName\] deleted"*
    - **Randomly choose one of:**
      - **97:**
        - **Modifier:**
          - `factor = 0`
          - Fleet flag *"omicron_theta_entity"* is set
        - Destroy Fleet: This
      - **3:**
        - **Modifier:**
          - `factor = 10000`
          - Fleet flag *"omicron_theta_entity"* is set

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
