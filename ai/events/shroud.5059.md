# shroud.5059

- **Type:** Event
- **ID:** `shroud.5059`
- **Listed in:** [Events > shroud](https://www.stnewhorizons.org/ai/events/groups/shroud.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=shroud&selectedEvent=shroud.5059](https://www.stnewhorizons.org/events.html?namespace=shroud&selectedEvent=shroud.5059)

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

- Country flag *"proxy_war_busted"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"proxy_war_busted"*
- **If the following is true:**
  - **Not:** Country flag *"proxy_war_busted_event_triggered"* is set
- **Then do:**
  - Set country flag *"proxy_war_busted_event_triggered"*
  - Trigger event [shroud.5060](https://www.stnewhorizons.org/ai/events/shroud.5060.md)
- **Otherwise:**
  - **Create Message:**
    - Type: PROXY WAR BUSTED MESSAGE TYPE
    - Localization: The belligerents involved discovered that we caused the proxy war. Empires involved in the Proxy War have their opinion of us changed by: -200
    - `days = 30`
- Remove country flag *"proxy_war_busted_check"*

## Triggered By (1)

Events that fire this event:

- [`shroud.5051`](https://www.stnewhorizons.org/ai/events/shroud.5051.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Proxy Warmongering Revealed](https://www.stnewhorizons.org/ai/events/shroud.5060.md) (`shroud.5060`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`shroud.5051`](https://www.stnewhorizons.org/ai/events/shroud.5051.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`shroud.5051`](https://www.stnewhorizons.org/ai/events/shroud.5051.md)
- depth 1: [`shroud.5054`](https://www.stnewhorizons.org/ai/events/shroud.5054.md)
- depth 1: [`shroud.5059`](https://www.stnewhorizons.org/ai/events/shroud.5059.md) <- **this event**
- depth 2: [Proxy Warmongering Revealed](https://www.stnewhorizons.org/ai/events/shroud.5055.md) (`shroud.5055`)
- depth 2: [Proxy Warmongering Revealed](https://www.stnewhorizons.org/ai/events/shroud.5060.md) (`shroud.5060`)

## Flags set by this event

`proxy_war_busted_event_triggered`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
