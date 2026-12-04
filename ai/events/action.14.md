# Subjugating \[GetPreFTLUpperPlural\]

- **Type:** Event
- **ID:** `action.14`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.14](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.14)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** none in the event data; the wiki's event list names it after the localisation key `action.14.name`
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `on_action_events.txt`

## Trigger Conditions

The event can only fire if:

- **FROM:**
  - Country type is **Primitive**
- Is a normal country
- Is not an Assimilator

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROMFROM:**
  - Apply modifier **"Stellar Culture Shock"** for 10 years
  - Transfer ownership to: ROOT
- **For every country:**
  - **Where:**
    - Has communications with The root scope
    - Is a normal country
    - **Not:** Is the same as The root scope
  - Apply opinion modifier *"opinion_primitive_violation"* towards The root scope
- **If the following is true:**
  - Is player-controlled
- **Then do:**
  - **The source's source:**
    - Remember this as target *"conquered_primitive_country"*
  - **The source:**
    - **Owner Species:**
      - Remember this as target *"conquered_primitive_species"*
  - Trigger event [action.140](https://www.stnewhorizons.org/ai/events/action.140.md)
- Reset Years Of Peace: **yes**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_colony_attackers_win`

## Triggers (1)

Events this event fires:

- [Subjugating \[GetPreFTLUpperPlural\]](https://www.stnewhorizons.org/ai/events/action.140.md) (`action.140`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Subjugating \[GetPreFTLUpperPlural\]](https://www.stnewhorizons.org/ai/events/action.14.md) (`action.14`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Subjugating \[GetPreFTLUpperPlural\]](https://www.stnewhorizons.org/ai/events/action.14.md) (`action.14`) <- **this event**
- depth 1: [Subjugating \[GetPreFTLUpperPlural\]](https://www.stnewhorizons.org/ai/events/action.140.md) (`action.140`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
