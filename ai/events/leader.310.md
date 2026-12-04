# leader.310

- **Type:** Event
- **ID:** `leader.310`
- **Listed in:** [Events > leader](https://www.stnewhorizons.org/ai/events/groups/leader.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=leader&selectedEvent=leader.310](https://www.stnewhorizons.org/events.html?namespace=leader&selectedEvent=leader.310)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `leader` (faction: generic, category: misc, 20 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `leader_events_2.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - Position On Last Resolution: Support
    - **For any owned leader where:**
      - Has trait **Mutual Support**
      - Is Assigned To Galcom: **yes**
    - **Not:** Is the same as The root scope
  - **Pick a random owned leader:**
    - **Where:**
      - Has trait **Mutual Support**
      - Is Assigned To Galcom: **yes**
    - Remember this as target *"galcom_delegate"*
  - **Add Favors:**
    - **Target:** prev
    - `value = 1`
  - **The root scope:**
    - **Add Trust:**
      - `amount = 5`
      - Who: Prev
  - **Create Message:**
    - Type: Favor Gained
    - Localization: Thanks to the skill of Leader, we have managed to gain a Favor and 5 Trust with the $WHO|Y$.
    - `days = 30`
    - **Target:** root.capital_scope
    - **Variable:**
      - Type: Name
      - Localization: WHO
      - Scope: Root
    - **Variable:**
      - Type: Name
      - Localization: Leader
      - Scope: Event Target:Galcom Delegate

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
