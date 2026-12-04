# preftl.2005

- **Type:** Event
- **ID:** `preftl.2005`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2005](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2005)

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

- **Not:** Has Situation Flag: Situation Event Progress 100 Happened

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set Situation Flag: Situation Event Progress 100 Happened
- **The owner:**
  - **Depending on:**
    - Trigger: Has Country Flag
    - **Apocalypse Now:**
      - **The previous scope:**
        - Trigger event [preftl.2051](https://www.stnewhorizons.org/ai/events/preftl.2051.md)
    - **Eyes Wide Open:**
      - **The previous scope:**
        - Trigger event [preftl.2065](https://www.stnewhorizons.org/ai/events/preftl.2065.md)
    - **Fervent Belief:**
      - **The previous scope:**
        - Trigger event [preftl.2070](https://www.stnewhorizons.org/ai/events/preftl.2070.md)
    - **Lords Of The Battlefield:**
      - **The previous scope:**
        - Trigger event [preftl.2075](https://www.stnewhorizons.org/ai/events/preftl.2075.md)
    - **Overwhelming Demand:**
      - **The previous scope:**
        - Trigger event [preftl.2080](https://www.stnewhorizons.org/ai/events/preftl.2080.md)
    - **Power Of Faith:**
      - **The previous scope:**
        - Trigger event [preftl.2085](https://www.stnewhorizons.org/ai/events/preftl.2085.md)
    - **Enhanced Immunity:**
      - **The previous scope:**
        - Trigger event [preftl.2090](https://www.stnewhorizons.org/ai/events/preftl.2090.md)
    - **True Prophet:**
      - **The previous scope:**
        - Trigger event [preftl.2026](https://www.stnewhorizons.org/ai/events/preftl.2026.md)
    - **Brilliant Banner:**
      - **The previous scope:**
        - Trigger event [preftl.2031](https://www.stnewhorizons.org/ai/events/preftl.2031.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
