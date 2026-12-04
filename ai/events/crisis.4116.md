# crisis.4116

- **Type:** Event
- **ID:** `crisis.4116`
- **Listed in:** [Events > crisis](https://www.stnewhorizons.org/ai/events/groups/crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4116](https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4116)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `crisis` (faction: generic, category: crisis, 23 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `nemesis_crisis_events.txt`

## Trigger Conditions

The event can only fire if:

- **For any playable country where:**
  - Is a Galactic Community member
  - **For any war where:**
    - **Using War Goal:**
      - Type: Wg Declared Crisis
      - Owner: Prev

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Playable Country:**
  - **Where:**
    - Is a Galactic Community member
    - **For any war where:**
      - **Using War Goal:**
        - Type: Wg Declared Crisis
        - Owner: Prev
  - Remember this as target *"community_war_leader"*
  - **Random War:**
    - **Where:**
      - **Using War Goal:**
        - Type: Wg Declared Crisis
        - Owner: Event Target:Community War Leader
    - Remember this as target *"crisis_war"*
- **Join War On Side:**
  - War: Event Target:Crisis War
  - Side: Event Target:Community War Leader

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
