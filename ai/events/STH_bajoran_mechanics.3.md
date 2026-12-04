# STH_bajoran_mechanics.3

- **Type:** Event
- **ID:** `STH_bajoran_mechanics.3`
- **Listed in:** [Events > STH_bajoran_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_mechanics&selectedEvent=STH_bajoran_mechanics.3](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_mechanics&selectedEvent=STH_bajoran_mechanics.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_bajoran_mechanics` (faction: bajoran, category: misc, 36 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_bajoran_mechanics_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"bajoran_republic"* is set
- **FROM:**
  - Leader flag *"bajoranKai"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROM:**
  - Remember this as target *"deadLeader"*
- **Create Saved Leader:**
  - Key: DeadBajoranKai
  - Name:
  - Creator: Root
  - Species: Root.Species
  - Class: Official
  - **Effect:**
    - Remember this as target *"deadBajoranKai"*
    - Rename to **"Event Target:DeadLeader"**
    - **If the following is true:**
      - **Target "deadLeader":**
        - Gender: Male
    - **Then do:**
      - Set Gender: Male
    - **Otherwise, if:**
      - **Target "deadLeader":**
        - Gender: Male
    - **Then do:**
      - Set Gender: Female
    - Change Leader Portrait: Event Target:DeadLeader
- Clear Global Event Target: BajoranKai

## After Effects

Executed after the player has picked an option (whichever it is):

- Trigger event [STH_bajoran_mechanics.5](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.5.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_death`

## Triggers (1)

Events this event fires:

- [Death of Kai \[deadBajoranKai.GetName\]](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.5.md) (`STH_bajoran_mechanics.5`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_bajoran_mechanics.3`](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.3.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_bajoran_mechanics.3`](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.3.md) <- **this event**
- depth 1: [Death of Kai \[deadBajoranKai.GetName\]](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.5.md) (`STH_bajoran_mechanics.5`)
- depth 2: [Time for the Vedeks to Elect a new Kai](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.8.md) (`STH_bajoran_mechanics.8`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
