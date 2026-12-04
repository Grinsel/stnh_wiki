# The Admonition

- **Type:** Event
- **ID:** `STH_admonition.4`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.4](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.4)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** The Admonition (text key `STH_admonition.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `sth_GFX_evt_admonition` ([image](https://www.stnewhorizons.org/pictures/admonition.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

The effects of the Admonition are more powerful than anyone could have imagined and the message was clearly not designed for organic minds, \[leader_trait_zhat_vash_recruit_name.GetName\] saw images of death, destruction and the annihilation of all organic life in a firestorm of untold power. Through the chaos inflicted on \[leader_trait_zhat_vash_recruit_name.GetHerHis\] mind \[leader_trait_zhat_vash_recruit_name.GetName\] could clearly see the cause of all this pain, synthetics. Once their mind became clear the Zhat Vash handler explained this is their purpose, to prevent this future from occurring.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - +600 Add Experience
  - Gain trait: **Zhat Vash Operative**
  - Set leader flag *"leader_zhat_vash"*
  - Lose trait: **Candidate to join the Zhat Vash**
  - Remember this as target *"leader_trait_zhat_vash_recruit_name"*

## Options (1)

1. Join the Zhat Vash.

## Option 1 of 1: Join the Zhat Vash.

Button text key: `STH_admonition.4.a`

### Effects

- **The owner:**
  - Trigger event [STH_admonition.7](https://www.stnewhorizons.org/ai/events/STH_admonition.7.md) after 7 days

### Triggers events

- [`STH_admonition.7`](https://www.stnewhorizons.org/ai/events/STH_admonition.7.md)

## Triggered By (3)

Events that fire this event:

- [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.3.md) (`STH_admonition.3`) - via option 2 "Set course for Aia."
- [Zhat Vash - Intelligence Report](https://www.stnewhorizons.org/ai/events/STH_admonition.20.md) (`STH_admonition.20`) - via option 2 "Attempt to recruit."
- [Zhat Vash - New Recruit](https://www.stnewhorizons.org/ai/events/STH_admonition.31.md) (`STH_admonition.31`) - via option 1 "Send the scientist.", option 2 "Send the Admiral."

## Triggers (1)

Events this event fires:

- [`STH_admonition.7`](https://www.stnewhorizons.org/ai/events/STH_admonition.7.md) - from option 1

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [`STH_admonition.1`](https://www.stnewhorizons.org/ai/events/STH_admonition.1.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_admonition.1`](https://www.stnewhorizons.org/ai/events/STH_admonition.1.md)
- depth 1: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.2.md) (`STH_admonition.2`)
- depth 2: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.3.md) (`STH_admonition.3`)
- depth 3: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.4.md) (`STH_admonition.4`) <- **this event**

## Flags set by this event

`leader_zhat_vash`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
