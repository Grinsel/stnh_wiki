# STH_onaction.3001

- **Type:** Event
- **ID:** `STH_onaction.3001`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.3001](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.3001)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_onaction` (faction: generic, category: misc, 65 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_onaction_events.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Is Any Starfleet Empire: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - The fleet exists
- **Then do:**
  - **The fleet:**
    - **The star system:**
      - **Every Fleet In System:**
        - **Where:**
          - **For any owned ship where:**
            - Ship class is **Starbase**
        - Remember this as target *"starbaseFleet"*
- **The owner:**
  - Set variable *"starbaseCount"* = 1
  - **Every Owned Ship:**
    - **Where:**
      - The fleet exists
      - **The fleet:**
        - Is the same as Target "starbaseFleet"
    - **Rename:**
      - Key: Starbase \[Root.starbaseCount\]
      - Variable String: \\\[Root.StarbaseCount\]

## Triggered By (1)

Events that fire this event:

- [`STH_onaction.3000`](https://www.stnewhorizons.org/ai/events/STH_onaction.3000.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_onaction.3000`](https://www.stnewhorizons.org/ai/events/STH_onaction.3000.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_onaction.3000`](https://www.stnewhorizons.org/ai/events/STH_onaction.3000.md)
- depth 1: [`STH_onaction.3001`](https://www.stnewhorizons.org/ai/events/STH_onaction.3001.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
