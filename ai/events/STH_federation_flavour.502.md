# Anbo-jytsu

- **Type:** Event
- **ID:** `STH_federation_flavour.502`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.502](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.502)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Anbo-jytsu (text key `STH_federation_flavour.502.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_anboJytsu3` ([image](https://www.stnewhorizons.org/pictures/anboJytsu3.webp))
- **Source file:** `STH_federation_flavour_events.txt`

## Description

After an intense bout, \[Root.Owner.GetCaptainTitle\] \[Root.Leader.GetName\] has been defeated by \[From.GetName\], who retains \[From.GetHerHis\] title as fleet Anbo-jytsu champion.

While it appeared that \[Root.Leader.GetName\] had a number of opportunities to best \[From.GetHerHis\], it was \[From.GetName\]'s experience that eventually won the championship for \[From.GetHerHim\].

Worse, \[Root.Leader.GetName\] appears to have aggravated a previous injury resulting in reduced motor function in \[Root.Leader.GetHerHis\] left arm.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Set leader flag *"hadAnboJytsu"*

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `STH_federation_flavour.502.a`

### Effects

- **The leader:**
  - Gain trait: **Maimed**

## Triggered By (1)

Events that fire this event:

- [Anbo-jytsu](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.500.md) (`STH_federation_flavour.500`) - via option 1 "Understood."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_federation_flavour.503`](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.503.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_federation_flavour.503`](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.503.md)
- depth 1: [Anbo-jytsu](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.500.md) (`STH_federation_flavour.500`)
- depth 2: [Anbo-jytsu](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.501.md) (`STH_federation_flavour.501`)
- depth 2: [Anbo-jytsu](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.502.md) (`STH_federation_flavour.502`) <- **this event**

## Flags set by this event

`hadAnboJytsu`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
