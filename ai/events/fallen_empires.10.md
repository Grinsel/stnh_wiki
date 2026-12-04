# fallen_empires.10

- **Type:** Event
- **ID:** `fallen_empires.10`
- **Listed in:** [Events > fallen_empires](https://www.stnewhorizons.org/ai/events/groups/fallen-empires.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=fallen_empires&selectedEvent=fallen_empires.10](https://www.stnewhorizons.org/events.html?namespace=fallen_empires&selectedEvent=fallen_empires.10)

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
  - Country type is **Unaffected Race** OR Country flag *"stnh_sleeping_giant"* is set
  - Is at peace
  - **For any playable country where:**
    - Country type is **Fail text** OR Country type is **Unaffected Race**
    - **Not:** Has communications with The root scope -> The owner
    - **Any one of:**
      - **All of:**
        - **The root scope -> The owner:**
          - Has Ai Personality: Fallen Empire Spiritualist
        - **For any owned planet where:**
          - Has active modifier **Holy World**
      - **All of:**
        - **The root scope -> The owner:**
          - Has Ai Personality: Fallen Empire Materialist
        - Has researched **Syntetic Workers**
        - **For any system within borders where:**
          - **Distance:**
            - Source: Root.Owner.Capital Scope
            - Max Distance: at most 200
      - Country type is **Unaffected Race**
      - **For any system within borders where:**
        - **Any Neighbor System:**
          - Has Hyperlane To: Prev
          - Is owned by The root scope -> The owner

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Playable Country:**
  - **Where:**
    - Country type is **Fail text** OR Country type is **Unaffected Race**
    - **Not:** Has communications with The root scope -> The owner
    - **Any one of:**
      - **All of:**
        - **The root scope -> The owner:**
          - Has Ai Personality: Fallen Empire Spiritualist
        - **For any owned planet where:**
          - Has active modifier **Holy World**
      - **All of:**
        - **The root scope -> The owner:**
          - Has Ai Personality: Fallen Empire Materialist
        - Has researched **Syntetic Workers**
        - **For any system within borders where:**
          - **Distance:**
            - Source: Root.Capital Scope
            - Max Distance: at most 200
      - Country type is **Unaffected Race**
      - **For any system within borders where:**
        - **Any Neighbor System:**
          - Has Hyperlane To: Prev
          - Is owned by The root scope
  - Establish Communications No Message: Root.Owner
  - **The root scope -> The owner:**
    - Remember this as target *"contact_empire"*
  - Trigger event [action.1](https://www.stnewhorizons.org/ai/events/action.1.md)

## Triggers (1)

Events this event fires:

- [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [`fallen_empires.10`](https://www.stnewhorizons.org/ai/events/fallen_empires.10.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
