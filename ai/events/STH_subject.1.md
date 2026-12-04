# STH_subject.1

- **Type:** Event
- **ID:** `STH_subject.1`
- **Listed in:** [Events > STH_subject](https://www.stnewhorizons.org/ai/events/groups/sth-subject.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_subject&selectedEvent=STH_subject.1](https://www.stnewhorizons.org/events.html?namespace=STH_subject&selectedEvent=STH_subject.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_subject` (faction: generic, category: misc, 4 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_subject_events.txt`

## Trigger Conditions

The event can only fire if:

- Is AI-controlled
- Is a subject/vassal
- The overlord exists
- Has Loyalty: at most -100
- **Not:** Country flag *"sth_independence_support_request_cooldown"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_independence_support_request_cooldown"* (720 days)
- Remember this as target *"sth_subject_requester"*
- **The overlord:**
  - Remember this as target *"sth_subject_overlord"*
- **Pick a random country:**
  - **Where:**
    - Is player-controlled
    - Is a normal country
    - Is independent
    - **Not:** Is the same as Target "sth subject overlord"
    - **Not:** Is In Federation With: Event Target:Sth Subject Overlord
    - Has communications with Target "sth subject requester"
    - Has communications with Target "sth subject overlord"
    - Is Hostile: Event Target:Sth Subject Overlord
    - **None of these:**
      - Country flag *"the_borg_collective"* is set
      - Is an Assimilator empire
      - Is Undine Empire: **yes**
      - Is Infester: **yes**
  - Trigger event [STH_subject.2](https://www.stnewhorizons.org/ai/events/STH_subject.2.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [A Subject Seeks Our Support](https://www.stnewhorizons.org/ai/events/STH_subject.2.md) (`STH_subject.2`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_subject.1`](https://www.stnewhorizons.org/ai/events/STH_subject.1.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_subject.1`](https://www.stnewhorizons.org/ai/events/STH_subject.1.md) <- **this event**
- depth 1: [A Subject Seeks Our Support](https://www.stnewhorizons.org/ai/events/STH_subject.2.md) (`STH_subject.2`)

## Flags set by this event

`sth_independence_support_request_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
