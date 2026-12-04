# shroud.5051

- **Type:** Event
- **ID:** `shroud.5051`
- **Listed in:** [Events > shroud](https://www.stnewhorizons.org/ai/events/groups/shroud.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=shroud&selectedEvent=shroud.5051](https://www.stnewhorizons.org/events.html?namespace=shroud&selectedEvent=shroud.5051)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `shroud` (faction: generic, category: misc, 13 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `shroud_events.txt`

## Trigger Conditions

The event can only fire if:

- **The source:**
  - Is From Proxy War: **yes**
  - **Instigator:**
    - Country flag *"proxy_war_busted"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [shroud.5054](https://www.stnewhorizons.org/ai/events/shroud.5054.md) after 7 days
- **The source -> Instigator:**
  - **If the following is true:**
    - **Not:** Country flag *"proxy_war_busted_check"* is set
  - **Then do:**
    - Set country flag *"proxy_war_busted_check"*
    - Trigger event [shroud.5059](https://www.stnewhorizons.org/ai/events/shroud.5059.md) after 7 days

## Triggers (2)

Events this event fires:

- [`shroud.5054`](https://www.stnewhorizons.org/ai/events/shroud.5054.md) - from the event's own effects (not a specific option)
- [`shroud.5059`](https://www.stnewhorizons.org/ai/events/shroud.5059.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`shroud.5051`](https://www.stnewhorizons.org/ai/events/shroud.5051.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`shroud.5051`](https://www.stnewhorizons.org/ai/events/shroud.5051.md) <- **this event**
- depth 1: [`shroud.5054`](https://www.stnewhorizons.org/ai/events/shroud.5054.md)
- depth 1: [`shroud.5059`](https://www.stnewhorizons.org/ai/events/shroud.5059.md)
- depth 2: [Proxy Warmongering Revealed](https://www.stnewhorizons.org/ai/events/shroud.5055.md) (`shroud.5055`)
- depth 2: [Proxy Warmongering Revealed](https://www.stnewhorizons.org/ai/events/shroud.5060.md) (`shroud.5060`)

## Flags set by this event

`proxy_war_busted_check`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
