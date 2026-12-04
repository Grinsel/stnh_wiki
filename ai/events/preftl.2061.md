# preftl.2061

- **Type:** Event
- **ID:** `preftl.2061`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2061](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2061)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `first_contact_dlc_situation_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Target -> The owner:**
    - Pops on planet: more than 2
- **Then do:**
  - **Target -> The owner:**
    - **Random Owned Pop Group:**
      - **Where:**
        - Is Robotic Species: **no**
      - Kill Single Pop: **yes**
  - Trigger event [preftl.2062](https://www.stnewhorizons.org/ai/events/preftl.2062.md) after 2 days
- **If the following is true:**
  - **Target -> The owner:**
    - Pops on planet: 2
- **Then do:**
  - **Target -> The owner:**
    - **Random Owned Pop Group:**
      - **Where:**
        - Is Robotic Species: **no**
      - Kill Single Pop: **yes**
  - Trigger event [preftl.2063](https://www.stnewhorizons.org/ai/events/preftl.2063.md) after 2 days

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
