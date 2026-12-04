# The Admonition

- **Type:** Event
- **ID:** `STH_admonition.5`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.5](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.5)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** The Admonition (text key `STH_admonition.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `sth_GFX_evt_admonitionBad` ([image](https://www.stnewhorizons.org/pictures/admonition_bad.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

The effects of the Admonition are more powerful than anyone could have imagined and the message was clearly not designed for organic minds, \[leader_trait_zhat_vash_recruit_name.GetName\] saw images of death, destruction and the annihilation of all organic by a synthetic power. Only the through sheer will of mind was \[leader_trait_zhat_vash_recruit_name.GetName\] able to prevent themselves from turning their disruptor on themselves as many others around the strange circle had already done. The damage caused will remain with them forever. Once \[leader_trait_zhat_vash_recruit_name.GetName\] was able to stand, the Zhat Vash handler told them that the singular purpose of the organisation is to prevent this future.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - +600 Add Experience
  - Gain trait: **Zhat Vash Operative**
  - Set leader flag *"leader_zhat_vash"*
  - Lose trait: **Candidate to join the Zhat Vash**
  - Remember this as target *"leader_trait_zhat_vash_recruit_name"*

## Options (1)

1. Good News.

## Option 1 of 1: Good News.

Button text key: `sth_good_news`

### Effects

- **The owner:**
  - Trigger event [STH_admonition.7](https://www.stnewhorizons.org/ai/events/STH_admonition.7.md) after 7 days

### Triggers events

- [`STH_admonition.7`](https://www.stnewhorizons.org/ai/events/STH_admonition.7.md)

## Triggered By (2)

Events that fire this event:

- [Zhat Vash - Intelligence Report](https://www.stnewhorizons.org/ai/events/STH_admonition.20.md) (`STH_admonition.20`) - via option 2 "Attempt to recruit."
- [Zhat Vash - New Recruit](https://www.stnewhorizons.org/ai/events/STH_admonition.31.md) (`STH_admonition.31`) - via option 1 "Send the scientist.", option 2 "Send the Admiral."

## Triggers (1)

Events this event fires:

- [`STH_admonition.7`](https://www.stnewhorizons.org/ai/events/STH_admonition.7.md) - from option 1

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [`STH_admonition.1`](https://www.stnewhorizons.org/ai/events/STH_admonition.1.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_admonition.1`](https://www.stnewhorizons.org/ai/events/STH_admonition.1.md)
- depth 1: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.2.md) (`STH_admonition.2`)
- depth 2: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.3.md) (`STH_admonition.3`)
- depth 3: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.4.md) (`STH_admonition.4`)
- depth 4: [`STH_admonition.7`](https://www.stnewhorizons.org/ai/events/STH_admonition.7.md)
- depth 5: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.5.md) (`STH_admonition.5`) <- **this event**

## Flags set by this event

`leader_zhat_vash`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
