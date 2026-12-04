# fallen_empires_awakening.2001

- **Type:** Event
- **ID:** `fallen_empires_awakening.2001`
- **Listed in:** [Events > fallen_empires_awakening](https://www.stnewhorizons.org/ai/events/groups/fallen-empires-awakening.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=fallen_empires_awakening&selectedEvent=fallen_empires_awakening.2001](https://www.stnewhorizons.org/events.html?namespace=fallen_empires_awakening&selectedEvent=fallen_empires_awakening.2001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `fallen_empires_awakening` (faction: generic, category: misc, 6 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `fallen_empire_awakening_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sleepers_awake_first_sleeper"*
- Stnh Make Awakened Giant: **yes**
- Gain Minerals +20000, Energy Credits +5000, Influence +1000
- Trigger event [fallen_empires.13](https://www.stnewhorizons.org/ai/events/fallen_empires.13.md)
- **If the following is true:**
  - **For any country where:**
    - Is a normal country
    - Relative power: \[{"who":"root"},{"category":"fleet"},{"value":{"\>=":"superior"}}\]
- **Then do:**
  - Trigger event [fallen_empires.13](https://www.stnewhorizons.org/ai/events/fallen_empires.13.md)
- **For every country:**
  - **Where:**
    - Is a normal country OR Country type is **Unaffected Race** OR Country flag *"stnh_sleeping_giant"* is set
    - **Not:** Has communications with The root scope
    - **Not:** Is the same as The root scope
  - Establish Communications No Message: Root
  - **The root scope:**
    - Remember this as target *"contact_empire"*
  - Trigger event [action.1](https://www.stnewhorizons.org/ai/events/action.1.md)

## Triggered By (1)

Events that fire this event:

- [`fallen_empires_awakening.10`](https://www.stnewhorizons.org/ai/events/fallen_empires_awakening.10.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`) - from the event's own effects (not a specific option)
- [OK](https://www.stnewhorizons.org/ai/events/fallen_empires.13.md) (`fallen_empires.13`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [`fallen_empires_awakening.2001`](https://www.stnewhorizons.org/ai/events/fallen_empires_awakening.2001.md) <- **this event**

## Flags set by this event

`sleepers_awake_first_sleeper`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
