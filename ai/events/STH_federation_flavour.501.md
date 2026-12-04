# Anbo-jytsu

- **Type:** Event
- **ID:** `STH_federation_flavour.501`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.501](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.501)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Anbo-jytsu (text key `STH_federation_flavour.501.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_anboJytsu2` ([image](https://www.stnewhorizons.org/pictures/anboJytsu2.webp))
- **Source file:** `STH_federation_flavour_events.txt`

## Description

After an intense bout, \[Root.Owner.GetCaptainTitle\] \[Root.Leader.GetName\] has defeated \[From.GetName\] to become the fleet Anbo-jytsu champion.

While it appeared that \[From.GetName\] would press \[From.GetHerHis\] advantage to an easy victory several times in the match, it was \[Root.Leader.GetName\]'s persistence that eventually won the championship for \[Root.Leader.GetHerHim\].

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Set leader flag *"hadAnboJytsu"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_federation_flavour.501.a`

### Effects

- **The leader:**
  - **Randomly choose one of:**
    - **10:**
      - Gain trait: **Adaptable**
    - **10:**
      - Gain trait: **Resilient**

## Triggered By (1)

Events that fire this event:

- [Anbo-jytsu](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.500.md) (`STH_federation_flavour.500`) - via option 1 "Understood."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_federation_flavour.503`](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.503.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_federation_flavour.503`](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.503.md)
- depth 1: [Anbo-jytsu](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.500.md) (`STH_federation_flavour.500`)
- depth 2: [Anbo-jytsu](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.501.md) (`STH_federation_flavour.501`) <- **this event**
- depth 2: [Anbo-jytsu](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.502.md) (`STH_federation_flavour.502`)

## Flags set by this event

`hadAnboJytsu`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
