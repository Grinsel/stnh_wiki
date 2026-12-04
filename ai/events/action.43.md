# action.43

- **Type:** Event
- **ID:** `action.43`
- **Listed in:** [Events > (no namespace)](https://www.stnewhorizons.org/ai/events/groups/no-namespace.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?selectedEvent=action.43](https://www.stnewhorizons.org/events.html?selectedEvent=action.43)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** none
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `on_action_events_1.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Remember this as target *"leaving_ally"*
- **If the following is true:**
  - **Target "leaving ally":**
    - **Is War Participant:**
      - War: Fromfrom
      - Side: Attackers
- **Then do:**
  - **The source's source:**
    - **Every Defender:**
      - **Target "leaving ally":**
        - **Set Truce:**
          - **Target:** prev
          - Type: War
      - **Set Truce:**
        - **Target:** event_target:leaving_ally
        - Type: War
- **Otherwise:**
  - **The source's source:**
    - **Every Attacker:**
      - **Target "leaving ally":**
        - **Set Truce:**
          - **Target:** prev
          - Type: War
      - **Set Truce:**
        - **Target:** event_target:leaving_ally
        - Type: War

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_war_participant_leaves_early`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
