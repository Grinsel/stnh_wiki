# Romulan Star Saved

- **Type:** Event
- **ID:** `STH_admonition.141`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.141](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.141)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Romulan Star Saved (text key `STH_admonition.141.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulan_sun` ([image](https://www.stnewhorizons.org/pictures/romulan_sun.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

It looks like the Romulan Star Empire have found a way of saving their own sun, at present it is unclear how they managed to do this or what technology they used to save themselves. There is no doubt that the Romulan's went to any length to save their homeworld nor have they shown much sympathy for the damaged caused to \[romulan_nova_rescue_planet.GetName\] but one would expect little else from the Star Empire.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"romulan_star_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"romulan_sun_saved"*

## Options (1)

1. Good news for the Romulan Empire.

## Option 1 of 1: Good news for the Romulan Empire.

Button text key: `STH_admonition.141.a`

## Triggered By (1)

Events that fire this event:

- [Romulan Star saved](https://www.stnewhorizons.org/ai/events/STH_admonition.135.md) (`STH_admonition.135`) - via option 1 "Long live Romulus."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Salvation for the Romulan Star](https://www.stnewhorizons.org/ai/events/STH_admonition.134.md) (`STH_admonition.134`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Salvation for the Romulan Star](https://www.stnewhorizons.org/ai/events/STH_admonition.134.md) (`STH_admonition.134`)
- depth 1: [Romulan Star saved](https://www.stnewhorizons.org/ai/events/STH_admonition.135.md) (`STH_admonition.135`)
- depth 2: [Romulan Star Saved](https://www.stnewhorizons.org/ai/events/STH_admonition.141.md) (`STH_admonition.141`) <- **this event**

## Flags set by this event

`romulan_sun_saved`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
