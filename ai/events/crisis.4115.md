# crisis.4115

- **Type:** Event
- **ID:** `crisis.4115`
- **Listed in:** [Events > crisis](https://www.stnewhorizons.org/ai/events/groups/crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4115](https://www.stnewhorizons.org/events.html?namespace=crisis&selectedEvent=crisis.4115)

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

- Is at war

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every War:**
  - **Where:**
    - **Any one of:**
      - **Using War Goal:**
        - Type: Wg Declared Crisis
        - Owner: Attacker
    - **None of the following:**
      - **Any Defender:**
        - Is the same as The root scope
  - Remove War Participant: Root

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
