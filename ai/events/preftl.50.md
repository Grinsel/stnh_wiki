# preftl.50

- **Type:** Event
- **ID:** `preftl.50`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.50](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.50)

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

- **The owner:**
  - **The capital planet:**
    - Has Observation Outpost: **yes**
    - observation_outpost_owner exists
- **None of these:**
  - Has Situation Flag: Had Recent Observation Event
  - Has Situation Flag: Has Ongoing Observation Event Chain
  - **The owner:**
    - **Any one of:**
      - Has origin **Fear of the Dark**
      - Country flag *"solarpunk_country"* is set
      - **The capital planet:**
        - **The planet:**
          - Has Carrier Flag: Has On Going Observation Situation

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Set Timed Situation Flag:**
  - Flag: Had Recent Observation Event
  - `days = 3600`
- **If the following is true:**
  - **The owner:**
    - **The capital planet:**
      - Has Observation Outpost: **yes**
      - observation_outpost_owner exists
- **Then do:**
  - **The owner -> The capital planet -> Observation Outpost Owner:**
    - Remember this as target *"observing_country"*
- **If the following is true:**
  - Target "observing country" exists
  - **The owner:**
    - **None of the following:**
      - **Is Broken Shackles Pre Ftl To Scope:**
        - SCOPE: Event Target:Observing Country
- **Then do:**
  - **Fire On Action:**
    - On Action: On Monthly Pulse Pre Ftl Observation

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
