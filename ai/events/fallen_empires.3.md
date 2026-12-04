# fallen_empires.3

- **Type:** Event
- **ID:** `fallen_empires.3`
- **Listed in:** [Events > fallen_empires](https://www.stnewhorizons.org/ai/events/groups/fallen-empires.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=fallen_empires&selectedEvent=fallen_empires.3](https://www.stnewhorizons.org/events.html?namespace=fallen_empires&selectedEvent=fallen_empires.3)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `fallen_empires` (faction: generic, category: misc, 12 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `fallen_empire_events.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Is a Fallen Empire
  - Is at peace
  - **Not:** Country flag *"fallen_empire_lost_war"* is set
  - **Not:** Country flag *"fallen_empire_sent_warning"* is set
  - Fleet power: more than 20000
  - **For any playable country where:**
    - Country type is **Fail text**
    - Has communications with The root scope -> The owner
    - **The root scope -> The owner:**
      - **Opinion:**
        - Who: Prev
        - Value: fewer than -99
    - **None of the following:**
      - **The root scope -> The owner:**
        - **Has Opinion Modifier:**
          - Who: Prev
          - Modifier: Refused Demands
    - **Not:** Country flag *"fe_demand_made"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"fallen_empire_sent_warning"* (360 days)
- **Random Playable Country:**
  - **Where:**
    - Country type is **Fail text**
    - Has communications with The root scope -> The owner
    - **The root scope -> The owner:**
      - **Opinion:**
        - Who: Prev
        - Value: fewer than -99
    - **None of the following:**
      - **The root scope -> The owner:**
        - **Has Opinion Modifier:**
          - Who: Prev
          - Modifier: Refused Demands
    - **Not:** Country flag *"fe_demand_made"* is set
  - **The root scope -> The owner:**
    - Set country flag *"fe_demand_made"*
  - **If the following is true:**
    - **The root scope -> The owner:**
      - Has Ai Personality Behaviour: Holy Planets
    - Is Valid Target Fe Cleanse Holy Worlds: **yes**
  - **Then do:**
    - Trigger event [fallen_empires.4](https://www.stnewhorizons.org/ai/events/fallen_empires.4.md)
  - **Otherwise, if:**
    - **The root scope -> The owner:**
      - Has **Fanatic Spiritualist** ethic
    - Is Valid Target Fe Stop Ai: **yes**
  - **Then do:**
    - Trigger event [fallen_empires.5](https://www.stnewhorizons.org/ai/events/fallen_empires.5.md)
  - **Otherwise, if:**
    - **The root scope -> The owner:**
      - Has **Fanatic Xenophile** ethic
    - Is Valid Target Fe Stop Atrocities: **yes**
  - **Then do:**
    - Trigger event [fallen_empires.6](https://www.stnewhorizons.org/ai/events/fallen_empires.6.md)
  - **Otherwise, if:**
    - **The root scope -> The owner:**
      - Has Ai Personality Behaviour: Demands Clear Borders
    - **For any system within borders where:**
      - **The root scope -> The owner:**
        - **For any system within borders where:**
          - Has Hyperlane To: Prevprev
  - **Then do:**
    - Trigger event [fallen_empires.7](https://www.stnewhorizons.org/ai/events/fallen_empires.7.md)
  - **Otherwise, if:**
    - **Not:** Has active modifier **Humiliated**
  - **Then do:**
    - Trigger event [fallen_empires.8](https://www.stnewhorizons.org/ai/events/fallen_empires.8.md)

## Triggers (5)

Events this event fires:

- [Communication from \[From.GetName\]](https://www.stnewhorizons.org/ai/events/fallen_empires.4.md) (`fallen_empires.4`) - from the event's own effects (not a specific option)
- [Communication from \[From.GetName\]](https://www.stnewhorizons.org/ai/events/fallen_empires.5.md) (`fallen_empires.5`) - from the event's own effects (not a specific option)
- [Communication from \[From.GetName\]](https://www.stnewhorizons.org/ai/events/fallen_empires.6.md) (`fallen_empires.6`) - from the event's own effects (not a specific option)
- [Communication from \[From.GetName\]](https://www.stnewhorizons.org/ai/events/fallen_empires.7.md) (`fallen_empires.7`) - from the event's own effects (not a specific option)
- [Communication from \[From.GetName\]](https://www.stnewhorizons.org/ai/events/fallen_empires.8.md) (`fallen_empires.8`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`fallen_empires.3`](https://www.stnewhorizons.org/ai/events/fallen_empires.3.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`fallen_empires.3`](https://www.stnewhorizons.org/ai/events/fallen_empires.3.md) <- **this event**
- depth 1: [Communication from \[From.GetName\]](https://www.stnewhorizons.org/ai/events/fallen_empires.4.md) (`fallen_empires.4`)
- depth 1: [Communication from \[From.GetName\]](https://www.stnewhorizons.org/ai/events/fallen_empires.5.md) (`fallen_empires.5`)
- depth 1: [Communication from \[From.GetName\]](https://www.stnewhorizons.org/ai/events/fallen_empires.6.md) (`fallen_empires.6`)
- depth 1: [Communication from \[From.GetName\]](https://www.stnewhorizons.org/ai/events/fallen_empires.7.md) (`fallen_empires.7`)
- depth 1: [Communication from \[From.GetName\]](https://www.stnewhorizons.org/ai/events/fallen_empires.8.md) (`fallen_empires.8`)

## Flags set by this event

`fallen_empire_sent_warning`, `fe_demand_made`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
