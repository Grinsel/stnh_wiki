# preftl.2002

- **Type:** Event
- **ID:** `preftl.2002`
- **Listed in:** [Events > preftl](groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2002](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2002)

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

- **Not:** Has Situation Flag: Situation Event Progress 35 Happened

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set Situation Flag: Situation Event Progress 35 Happened
- **Depending on:**
  - Trigger: Current Situation Approach
  - **Watch and Learn:**
    - **Randomly choose one of:**
      - **50:**
        - **Modifier:**
          - `factor = 2`
          - **Target -> The owner:**
            - Is Spiritualist
        - Trigger event [preftl.2006](preftl.2006.md)
      - **50:**
        - **Modifier:**
          - `factor = 2`
          - **Target -> The owner:**
            - Is Militarist
        - Trigger event [preftl.2007](preftl.2007.md)
  - **Provide Aid:**
    - **Randomly choose one of:**
      - **50:**
        - Trigger event [preftl.2008](preftl.2008.md)
      - **50:**
        - Trigger event [preftl.2009](preftl.2009.md)
  - **Promote the Disease:**
    - **Randomly choose one of:**
      - **70:**
        - Trigger event [preftl.2010](preftl.2010.md)
      - **30:**
        - Trigger event [preftl.2011](preftl.2011.md)

---

[Events index](index.md) | [All areas](../index.md)
