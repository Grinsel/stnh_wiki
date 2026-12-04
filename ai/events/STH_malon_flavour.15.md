# Foreign response to our actions

- **Type:** Event
- **ID:** `STH_malon_flavour.15`
- **Listed in:** [Events > STH_malon_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-malon-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_malon_flavour&selectedEvent=STH_malon_flavour.15](https://www.stnewhorizons.org/events.html?namespace=STH_malon_flavour&selectedEvent=STH_malon_flavour.15)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_malon_flavour` (faction: generic, category: misc, 17 events)
- **Title:** Foreign response to our actions (text key `STH_malon_flavour.15.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_malonFreighe2` ([image](https://www.stnewhorizons.org/pictures/malon2.webp))
- **Source file:** `STH_malon_flavour_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

We have now received the official response from \[dumping_location_owner.GetName\], and whilst they have reacted with concern it appears that they are not willing to take any further action against us, clearly fearing our superior technology and might. We should continue to exploit their weakness and refusal to act.

## Description variant 2 of 3

We have now received the official response from \[dumping_location_owner.GetName\], and they have responded with anger and threats of further action against us. Our military leaders are suggesting that we should prepare for retaliation and potential violence.

## Description variant 3 of 3

We have now received the official response from \[dumping_location_owner.GetName\], it seems they have closed their borders against us and will bar any of our ships from gaining entry into their space.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random system:**
  - **Where:**
    - Star flag *"dumping_location_2"* is set OR Star flag *"dumping_location_3"* is set
  - **The owner:**
    - Remember this as target *"dumping_location_owner"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered By (1)

Events that fire this event:

- [Malon ship caught leaving flytipping](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.14.md) (`STH_malon_flavour.14`) - via option 1 "Take no further action."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_malon_flavour.9`](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.9.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_malon_flavour.9`](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.9.md)
- depth 1: [Fleet caught dumping waste.](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.13.md) (`STH_malon_flavour.13`)
- depth 1: [Malon ship caught leaving flytipping](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.14.md) (`STH_malon_flavour.14`)
- depth 2: [Foreign response to our actions](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.15.md) (`STH_malon_flavour.15`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
