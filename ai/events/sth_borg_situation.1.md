# sth_borg_situation.1

- **Type:** Event
- **ID:** `sth_borg_situation.1`
- **Listed in:** [Events > sth_borg_situation](https://www.stnewhorizons.org/ai/events/groups/sth-borg-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_borg_situation&selectedEvent=sth_borg_situation.1](https://www.stnewhorizons.org/events.html?namespace=sth_borg_situation&selectedEvent=sth_borg_situation.1)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `sth_borg_situation` (faction: borg, category: misc, 15 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_situation_events.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Is an Assimilator empire
- Current Situation Approach: Resistance is Futile

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **If the following is true:**
    - **Any Owned Species:**
      - **Not:** Has trait **Assimilated**
  - **Then do:**
    - **For every owned planet:**
      - **Where:**
        - **Any Owned Species:**
          - **Not:** Has trait **Partially Assimilated**
      - **The planet:**
        - **Carrier Event:**
          - Id: Sth Borg Situation.3
          - `days = 1`
    - **For every owned planet:**
      - **Where:**
        - **Any Owned Species:**
          - **Not:** Has trait **Assimilated**
      - **The planet:**
        - **Carrier Event:**
          - Id: Sth Borg Situation.2
          - `days = 1`
  - **If the following is true:**
    - Is Former Drone Country: **yes**
    - **Any Owned Pop Group:**
      - Has trait **Assimilated**
  - **Then do:**
    - **For every owned planet:**
      - **Where:**
        - **Any Owned Species:**
          - **None of these:**
            - Has trait **Assimilated**
            - Has trait **Partially Assimilated**
      - **The planet:**
        - **Carrier Event:**
          - Id: Sth Borg Situation.3
          - `days = 1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
