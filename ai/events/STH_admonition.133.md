# Solar eruption from the Romulan Star

- **Type:** Event
- **ID:** `STH_admonition.133`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.133](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.133)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Solar eruption from the Romulan Star (text key `STH_admonition.133.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulan_sun` ([image](https://www.stnewhorizons.org/pictures/romulan_sun.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

There has been a further solar eruption from the Romulan star, the dying star continues to cause damages to anything in its path. The inhabitants of the system can only hope for a swift evacuation or a miracle to save them.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set

## Options (1)

1. Bad News.

## Option 1 of 1: Bad News.

Button text key: `sth_bad_news`

### Effects

- ***Behind the scenes:***
  - Set country flag *"romulan_star_nova_cooldown"* (10 days)

### Flags set

`romulan_star_nova_cooldown`

## Triggered By (1)

Events that fire this event:

- [`STH_admonition.132`](https://www.stnewhorizons.org/ai/events/STH_admonition.132.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_admonition.132`](https://www.stnewhorizons.org/ai/events/STH_admonition.132.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_admonition.132`](https://www.stnewhorizons.org/ai/events/STH_admonition.132.md)
- depth 1: [Solar eruption from the Romulan Star](https://www.stnewhorizons.org/ai/events/STH_admonition.133.md) (`STH_admonition.133`) <- **this event**

## Flags set by this event

`romulan_star_nova_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
