# action.213

- **Type:** Event
- **ID:** `action.213`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.213](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.213)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `on_action_events.txt`

## Trigger Conditions

The event can only fire if:

- **The federation:**
  - **For any member where:**
    - Is an overlord
    - **For any subject where:**
      - Is In Federation With: Prev

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The federation:**
  - **Every Member:**
    - **Where:**
      - Is an overlord
      - **For any subject where:**
        - Is In Federation With: Prev
    - Set country flag *"left_federation_overlord"* (10 days)
    - **Every Subject:**
      - **Where:**
        - Is In Federation With: Prev
      - **Leave Alliance:**
        - Override Requirements: **yes**

## After Effects

Executed after the player has picked an option (whichever it is):

- **If the following is true:**
  - **For any country where:**
    - Is Agency Country: OR Country flag *"united_federation_of_planets"* is set
    - Country flag *"left_federation_overlord"* is set
- **Then do:**
  - Trigger event [STH_onaction.551](https://www.stnewhorizons.org/ai/events/STH_onaction.551.md)

## Triggers (1)

Events this event fires:

- [`STH_onaction.551`](https://www.stnewhorizons.org/ai/events/STH_onaction.551.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`action.213`](https://www.stnewhorizons.org/ai/events/action.213.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`action.213`](https://www.stnewhorizons.org/ai/events/action.213.md) <- **this event**
- depth 1: [`STH_onaction.551`](https://www.stnewhorizons.org/ai/events/STH_onaction.551.md)

## Flags set by this event

`left_federation_overlord`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
