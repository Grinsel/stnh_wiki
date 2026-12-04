# Borg Ship Active!

- **Type:** Event
- **ID:** `STH_admonition.56`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.56](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.56)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Borg Ship Active! (text key `STH_admonition.56.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_borgAssimilation1` ([image](https://www.stnewhorizons.org/pictures/borgAssimilation1.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

\[Root.GetRulerTitle\], the Borg vessel appears to be regaining its functions and we have lost contact with our teams who were on the ship, including the mission leader, we should fear the worse and assume they are now part of the collective. We must send every available vessel to destroy the cube before it can regenerate further.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"romulan_borg_artifact_claimed"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "romulan borg artifact ship":**
  - Set Event Locked: **no**
  - Assign leader: Target "sth borg artifact leader assimilated 1"
  - +35 Reduce Hp Percent

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered By (1)

Events that fire this event:

- [`STH_admonition.57`](https://www.stnewhorizons.org/ai/events/STH_admonition.57.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_admonition.57`](https://www.stnewhorizons.org/ai/events/STH_admonition.57.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_admonition.57`](https://www.stnewhorizons.org/ai/events/STH_admonition.57.md)
- depth 1: [Borg Ship Active!](https://www.stnewhorizons.org/ai/events/STH_admonition.56.md) (`STH_admonition.56`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
