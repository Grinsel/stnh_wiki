# paragon_2.1015

- **Type:** Event
- **ID:** `paragon_2.1015`
- **Listed in:** [Events > paragon_2](https://www.stnewhorizons.org/ai/events/groups/paragon-2.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=paragon_2&selectedEvent=paragon_2.1015](https://www.stnewhorizons.org/events.html?namespace=paragon_2&selectedEvent=paragon_2.1015)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `paragon_2` (faction: generic, category: misc, 5 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `paragon_events_2.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROMFROM:**
  - **Every Ground Combat Attacker:**
    - **If the following is true:**
      - The leader exists
    - **Then do:**
      - **The leader:**
        - Remember this as target *"attacking_general"*
        - **If the following is true:**
          - The source exists
          - Has trait **Interrogator** OR Is Intel Leader:
        - **Then do:**
          - **ROOT:**
            - Gain 10 intel on The root scope -> The source
        - **If the following is true:**
          - The source exists
          - Has trait **Interrogator 2** OR Is Intel Leader:
        - **Then do:**
          - **ROOT:**
            - Gain 20 intel on The root scope -> The source
        - **If the following is true:**
          - The source exists
          - Has trait **Interrogator 3** OR Is Intel Leader:
        - **Then do:**
          - **ROOT:**
            - Gain 30 intel on The root scope -> The source

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_colony_attackers_win`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
