# sth_borg_situation.27

- **Type:** Event
- **ID:** `sth_borg_situation.27`
- **Listed in:** [Events > sth_borg_situation](https://www.stnewhorizons.org/ai/events/groups/sth-borg-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_borg_situation&selectedEvent=sth_borg_situation.27](https://www.stnewhorizons.org/events.html?namespace=sth_borg_situation&selectedEvent=sth_borg_situation.27)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_borg_situation` (faction: borg, category: misc, 15 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_situation_events.txt`

## Trigger Conditions

The event can only fire if:

- Is an Assimilator empire

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Borg Assimilation Target Planet Situation
  - **Random Owned Pop Group:**
    - **Where:**
      - **None of these:**
        - Has trait **Assimilated**
        - Has trait **Partially Assimilated**
      - **Not:** Has trait **Holographic Lifeform**
      - **None of the following:**
        - **The species:**
          - Species flag *"non_corporeal"* is set
      - **None of the following:**
        - **The species:**
          - Species flag *"fluidic_upkeep"* is set
      - **Not:** Has Pop Group Flag: Assimilation Delay
    - **Partially Assimilate Pop 1:**
      - Assimilator: Root
    - **Set Timed Pop Group Flag:**
      - Flag: Assimilation Delay
      - `days = 3`
    - *Log: "\[THIS.GetName\] has been part assimilated"*

## Triggered By (1)

Events that fire this event:

- [`sth_borg_situation.26`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.26.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`sth_borg_situation.26`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.26.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_borg_situation.26`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.26.md)
- depth 1: [`sth_borg_situation.27`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.27.md) <- **this event**
- depth 1: [Assmilation Drive Complete](https://www.stnewhorizons.org/ai/events/sth_borg_situation.28.md) (`sth_borg_situation.28`)
- depth 1: [`sth_borg_situation.29`](https://www.stnewhorizons.org/ai/events/sth_borg_situation.29.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
