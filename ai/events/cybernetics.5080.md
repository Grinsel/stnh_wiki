# cybernetics.5080

- **Type:** Event
- **ID:** `cybernetics.5080`
- **Listed in:** [Events > cybernetics](https://www.stnewhorizons.org/ai/events/groups/cybernetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=cybernetics&selectedEvent=cybernetics.5080](https://www.stnewhorizons.org/events.html?namespace=cybernetics&selectedEvent=cybernetics.5080)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `cybernetics` (faction: generic, category: misc, 1 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `machine_age_events_2.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every owned leader:**
  - **Where:**
    - **The species:**
      - Has trait **Machine**
    - **None of these:**
      - Has trait **Synthetic**
      - Leader flag *"renowned_leader"* is set
      - Leader flag *"legendary_leader"* is set
    - Is Gestalt Node: **no**
  - Gain trait: **Synthetic**
- **Every Pool Leader:**
  - **Where:**
    - **The species:**
      - Has trait **Machine**
    - **Not:** Has trait **Synthetic**
  - Gain trait: **Synthetic**
- **Create Message:**
  - Type: MESSAGE ALL GAINED TRAIT
  - Localization: All eligible Leaders gained the $TRAIT|Y$ trait.
  - `days = 5`
  - **Variable:**
    - Type: Key
    - Value: Synthetic
    - Localization: TRAIT
  - **Variable:**
    - Key: TRAIT KEY
    - Value: Synthetic
  - **Variable:**
    - Key: Border
    - Value: GFX Invisible

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
