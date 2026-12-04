# STH_borg.50

- **Type:** Event
- **ID:** `STH_borg.50`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.50](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.50)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_mechanics_events.txt`

## Trigger Conditions

The event can only fire if:

- Is an Assimilator empire

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Is an Assimilator empire
    - **Any Owned Pop Group:**
      - **Not:** Has trait **Assimilated**
  - Trigger event [STH_borg.51](https://www.stnewhorizons.org/ai/events/STH_borg.51.md)
  - **If the following is true:**
    - Has Edict: Edict Borg Mass Assimilation
  - **Then do:**
    - **Randomly choose one of:**
      - **25:**
        - Trigger event [STH_borg.51](https://www.stnewhorizons.org/ai/events/STH_borg.51.md) after 15 days (random delay up to 5 days)
      - **50:**
        - Trigger event [STH_borg.51](https://www.stnewhorizons.org/ai/events/STH_borg.51.md) after 10 days (random delay up to 5 days)
        - Trigger event [STH_borg.51](https://www.stnewhorizons.org/ai/events/STH_borg.51.md) after 15 days (random delay up to 5 days)
      - **25:**
        - Trigger event [STH_borg.51](https://www.stnewhorizons.org/ai/events/STH_borg.51.md) after 10 days (random delay up to 5 days)
        - Trigger event [STH_borg.51](https://www.stnewhorizons.org/ai/events/STH_borg.51.md) after 15 days (random delay up to 5 days)
        - Trigger event [STH_borg.51](https://www.stnewhorizons.org/ai/events/STH_borg.51.md) after 20 days (random delay up to 5 days)
  - **If the following is true:**
    - Has ascension perk **Advanced Assimilation Protocol**
  - **Then do:**
    - Trigger event [STH_borg.51](https://www.stnewhorizons.org/ai/events/STH_borg.51.md) after 10 days (random delay up to 5 days)
    - Trigger event [STH_borg.51](https://www.stnewhorizons.org/ai/events/STH_borg.51.md) after 15 days (random delay up to 5 days)
    - Trigger event [STH_borg.51](https://www.stnewhorizons.org/ai/events/STH_borg.51.md) after 20 days (random delay up to 5 days)
    - Trigger event [STH_borg.51](https://www.stnewhorizons.org/ai/events/STH_borg.51.md) after 25 days (random delay up to 5 days)
    - Trigger event [STH_borg.51](https://www.stnewhorizons.org/ai/events/STH_borg.51.md) after 30 days (random delay up to 5 days)
- **Pick a random country:**
  - **Where:**
    - Is Former Drone Country: **yes**
    - **Any Owned Pop Group:**
      - Has trait **Assimilated**
  - Trigger event [STH_borg.52](https://www.stnewhorizons.org/ai/events/STH_borg.52.md)
- **Pick a random country:**
  - **Where:**
    - Is an Assimilator empire
    - **Any Controlled Planet:**
      - Is a colony
      - **Any one of:**
        - **Not:** Is Controlled By: Owner
        - Is Artificial Planet: **no**
  - Trigger event [STH_borg.61](https://www.stnewhorizons.org/ai/events/STH_borg.61.md)

## Triggers (3)

Events this event fires:

- [`STH_borg.51`](https://www.stnewhorizons.org/ai/events/STH_borg.51.md) - from the event's own effects (not a specific option)
- [`STH_borg.52`](https://www.stnewhorizons.org/ai/events/STH_borg.52.md) - from the event's own effects (not a specific option)
- [`STH_borg.61`](https://www.stnewhorizons.org/ai/events/STH_borg.61.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_borg.50`](https://www.stnewhorizons.org/ai/events/STH_borg.50.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_borg.50`](https://www.stnewhorizons.org/ai/events/STH_borg.50.md) <- **this event**
- depth 1: [`STH_borg.51`](https://www.stnewhorizons.org/ai/events/STH_borg.51.md)
- depth 1: [`STH_borg.52`](https://www.stnewhorizons.org/ai/events/STH_borg.52.md)
- depth 1: [`STH_borg.61`](https://www.stnewhorizons.org/ai/events/STH_borg.61.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
