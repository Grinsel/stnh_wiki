# Zhat Vash - Mission Successful

- **Type:** Event
- **ID:** `STH_admonition.14`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.14](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.14)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Zhat Vash - Mission Successful (text key `STH_admonition.14.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_androids` ([image](https://www.stnewhorizons.org/pictures/androids.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

Council, our operatives within \[zhat_vash_sci_target_leader2_country.GetName\] arranged a private 'meeting' with \[zhat_vash_sci_target_leader2.GetName\] where by they were successfully convinced that the this field of research is no longer healthy for them to continue with. Thanks to our advanced processes they will not remember the encounter and as an added bonus we managed to obtain useful intelligence and research from their databases.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"zhat_vash_sci_target_leader2"* is set
  - Lose trait: **Expertise: Synthetics**

## Options (1)

1. Good News.

## Option 1 of 1: Good News.

Button text key: `sth_good_news`

### Effects

- **Add Stored Research:**
  - Type: Society
  - `amount = 100`
- **Target "zhat vash sci target country":**
  - Trigger event [STH_admonition.15](https://www.stnewhorizons.org/ai/events/STH_admonition.15.md) after 3 days

### Triggers events

- [Scientist no longer interested in synthetic research](https://www.stnewhorizons.org/ai/events/STH_admonition.15.md) (`STH_admonition.15`)

## Triggered By (1)

Events that fire this event:

- [Zhat Vash - Intelligence Report](https://www.stnewhorizons.org/ai/events/STH_admonition.13.md) (`STH_admonition.13`) - via option 1 "Send an operative.", option 2 "Send an operative.", option 3 "Send an operative."

## Triggers (1)

Events this event fires:

- [Scientist no longer interested in synthetic research](https://www.stnewhorizons.org/ai/events/STH_admonition.15.md) (`STH_admonition.15`) - from option 1

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [`STH_admonition.1`](https://www.stnewhorizons.org/ai/events/STH_admonition.1.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_admonition.1`](https://www.stnewhorizons.org/ai/events/STH_admonition.1.md)
- depth 1: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.2.md) (`STH_admonition.2`)
- depth 2: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.3.md) (`STH_admonition.3`)
- depth 3: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.4.md) (`STH_admonition.4`)
- depth 4: [Zhat Vash - Intelligence Report](https://www.stnewhorizons.org/ai/events/STH_admonition.20.md) (`STH_admonition.20`)
- depth 5: [`STH_admonition.10`](https://www.stnewhorizons.org/ai/events/STH_admonition.10.md)
- depth 6: [Zhat Vash - Intelligence Report](https://www.stnewhorizons.org/ai/events/STH_admonition.11.md) (`STH_admonition.11`)
- depth 7: [Zhat Vash - Intelligence Report](https://www.stnewhorizons.org/ai/events/STH_admonition.13.md) (`STH_admonition.13`)
- depth 8: [Zhat Vash - Mission Successful](https://www.stnewhorizons.org/ai/events/STH_admonition.14.md) (`STH_admonition.14`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
