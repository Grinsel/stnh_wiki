# Supernova

- **Type:** Event
- **ID:** `STH_prodigy.101`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.101](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.101)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** Supernova (text key `STH_prodigy.101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_prodigy_return` ([image](https://www.stnewhorizons.org/pictures/prodigy_return.webp))
- **Source file:** `STH_prodigy_story_events.txt`

## Description

On board the Protostar Dal and the ETH frantically attempt to shut down the Proto-drive before the ship reaches its destination, knowing that the ship now carries unwanted intruders, looking to attack \[Root.GetName\].

## Options (1)

1. The Diviner is here.

## Option 1 of 1: The Diviner is here.

Button text key: `STH_prodigy.101.a`

### Effects

- **If the following is true:**
  - Country flag *"prodigy_situation_roktok"* is set OR Country flag *"prodigy_situation_murf"* is set
- **Then do:**
  - Trigger event [STH_prodigy.102](https://www.stnewhorizons.org/ai/events/STH_prodigy.102.md)
- **Otherwise, if:**
  - Country flag *"prodigy_situation_jankom"* is set
- **Then do:**
  - Trigger event [STH_prodigy.105](https://www.stnewhorizons.org/ai/events/STH_prodigy.105.md)
- **Otherwise, if:**
  - Country flag *"prodigy_situation_zero"* is set
- **Then do:**
  - Trigger event [STH_prodigy.108](https://www.stnewhorizons.org/ai/events/STH_prodigy.108.md)
- **Otherwise, if:**
  - Country flag *"prodigy_situation_gwyn"* is set
- **Then do:**
  - Trigger event [STH_prodigy.111](https://www.stnewhorizons.org/ai/events/STH_prodigy.111.md)
- **Otherwise, if:**
  - Country flag *"prodigy_situation_leader_rescued"* is set
- **Then do:**
  - Trigger event [STH_prodigy.114](https://www.stnewhorizons.org/ai/events/STH_prodigy.114.md)
- **Otherwise:**
  - Trigger event [STH_prodigy.117](https://www.stnewhorizons.org/ai/events/STH_prodigy.117.md)

### Triggers events

- [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.102.md) (`STH_prodigy.102`)
- [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.105.md) (`STH_prodigy.105`)
- [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.108.md) (`STH_prodigy.108`)
- [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.111.md) (`STH_prodigy.111`)
- [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.114.md) (`STH_prodigy.114`)
- [Supernova Part II](https://www.stnewhorizons.org/ai/events/STH_prodigy.117.md) (`STH_prodigy.117`)

## Triggers (6)

Events this event fires:

- [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.102.md) (`STH_prodigy.102`) - from option 1
- [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.105.md) (`STH_prodigy.105`) - from option 1
- [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.108.md) (`STH_prodigy.108`) - from option 1
- [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.111.md) (`STH_prodigy.111`) - from option 1
- [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.114.md) (`STH_prodigy.114`) - from option 1
- [Supernova Part II](https://www.stnewhorizons.org/ai/events/STH_prodigy.117.md) (`STH_prodigy.117`) - from option 1

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.101.md) (`STH_prodigy.101`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.101.md) (`STH_prodigy.101`) <- **this event**
- depth 1: [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.102.md) (`STH_prodigy.102`)
- depth 1: [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.105.md) (`STH_prodigy.105`)
- depth 1: [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.108.md) (`STH_prodigy.108`)
- depth 1: [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.111.md) (`STH_prodigy.111`)
- depth 1: [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.114.md) (`STH_prodigy.114`)
- depth 1: [Supernova Part II](https://www.stnewhorizons.org/ai/events/STH_prodigy.117.md) (`STH_prodigy.117`)
- depth 2: [Drednok Defeated](https://www.stnewhorizons.org/ai/events/STH_prodigy.103.md) (`STH_prodigy.103`)
- depth 2: [STH_prodigy.11043.name](https://www.stnewhorizons.org/ai/events/STH_prodigy.104.md) (`STH_prodigy.104`)
- depth 2: [Jankom Pog to the rescue](https://www.stnewhorizons.org/ai/events/STH_prodigy.106.md) (`STH_prodigy.106`)
- depth 2: [Jankom Pog Defeated](https://www.stnewhorizons.org/ai/events/STH_prodigy.107.md) (`STH_prodigy.107`)
- depth 2: [Zero Successful](https://www.stnewhorizons.org/ai/events/STH_prodigy.109.md) (`STH_prodigy.109`)
- depth 2: [Zero Unsuccessful.](https://www.stnewhorizons.org/ai/events/STH_prodigy.110.md) (`STH_prodigy.110`)
- depth 2: [The Diviner Defeated](https://www.stnewhorizons.org/ai/events/STH_prodigy.112.md) (`STH_prodigy.112`)
- depth 2: [The Diviner Victorious](https://www.stnewhorizons.org/ai/events/STH_prodigy.113.md) (`STH_prodigy.113`)
- depth 2: [Escalation Avoided](https://www.stnewhorizons.org/ai/events/STH_prodigy.115.md) (`STH_prodigy.115`)
- depth 2: [Situation Escalates](https://www.stnewhorizons.org/ai/events/STH_prodigy.116.md) (`STH_prodigy.116`)
- depth 2: [Supernova Part II](https://www.stnewhorizons.org/ai/events/STH_prodigy.118.md) (`STH_prodigy.118`)
- depth 3: [Supernova Part II](https://www.stnewhorizons.org/ai/events/STH_prodigy.119.md) (`STH_prodigy.119`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
