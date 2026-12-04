# preftl.2003

- **Type:** Event
- **ID:** `preftl.2003`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2003](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2003)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `first_contact_dlc_situation_events.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Has Situation Flag: Situation Event Progress 70 Happened

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set Situation Flag: Situation Event Progress 70 Happened
- **The owner:**
  - **Depending on:**
    - Trigger: Has Country Flag
    - **Religious Mania:**
      - **The previous scope:**
        - Trigger event [preftl.2025](https://www.stnewhorizons.org/ai/events/preftl.2025.md)
    - **Rise Of Warlords:**
      - **The previous scope:**
        - Trigger event [preftl.2030](https://www.stnewhorizons.org/ai/events/preftl.2030.md)
    - **Angels Of Mercy:**
      - **The previous scope:**
        - Trigger event [preftl.2020](https://www.stnewhorizons.org/ai/events/preftl.2020.md)
    - **Demonic Invaders:**
      - **The previous scope:**
        - Trigger event [preftl.2021](https://www.stnewhorizons.org/ai/events/preftl.2021.md)
    - **Rampant Contagion:**
      - **The previous scope:**
        - Trigger event [preftl.2035](https://www.stnewhorizons.org/ai/events/preftl.2035.md)
    - **Survival Fittest:**
      - **The previous scope:**
        - Trigger event [preftl.2040](https://www.stnewhorizons.org/ai/events/preftl.2040.md)
    - **Eyes Wide Open:**
      - **The previous scope:**
        - Trigger event [preftl.2065](https://www.stnewhorizons.org/ai/events/preftl.2065.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
