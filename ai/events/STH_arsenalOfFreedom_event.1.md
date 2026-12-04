# Arsenal of Freedom

- **Type:** Event
- **ID:** `STH_arsenalOfFreedom_event.1`
- **Listed in:** [Events > STH_arsenalOfFreedom_event](https://www.stnewhorizons.org/ai/events/groups/sth-arsenaloffreedom-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_arsenalOfFreedom_event&selectedEvent=STH_arsenalOfFreedom_event.1](https://www.stnewhorizons.org/events.html?namespace=STH_arsenalOfFreedom_event&selectedEvent=STH_arsenalOfFreedom_event.1)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_arsenalOfFreedom_event` (faction: generic, category: anomaly, 10 events)
- **Title:** Arsenal of Freedom (text key `STH_arsenalOfFreedom_event.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_arsenalOfFreedom2` ([image](https://www.stnewhorizons.org/pictures/arsenalOfFreedom2.webp))
- **Source file:** `STH_anomaly_arsenalOfFreedom.txt`

## Description

Captain \[Root.GetLeaderName\] opens a channel to the source of the transmission on the surface and is greeted by an automated holographic communication system. It makes several enquiries about the \[Root.GetFleetName\]'s intention to purchase but otherwise reveals little before closing the channel.

The Captain prepares and leads an away team of the senior staff to the planet, beaming into thick vegetation. After a few moments the Chief of Security notices tritanium debris in the area, damaged in a manner far beyond our current technology.

The Executive Officer is accosted by what appears to be a senior fleet commander, however after a series of suspicious questions the imposter is revealed as another hologram before a series of weapon drones set upon the away team. The group fend off the first wave of drones, but are forced to retreat to a nearby cave after the Chief Medical Officer is injured.

In orbit, the \[Root.GetFleetName\] is under attack from an unseen orbital weapons platform, while communications around the planet appear to be jammed.

## Options (3)

1. Shields up, return fire!
2. Open a channel, let's negotiate.
3. The away team is expendable, leave orbit.

## Option 1 of 3: Shields up, return fire!

Button text key: `STH_arsenalOfFreedom_event.1.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - Trigger event [STH_arsenalOfFreedom_event.2](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.2.md) after 2 days
    - **60:**
      - Trigger event [STH_arsenalOfFreedom_event.3](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.3.md) after 2 days
    - **30:**
      - Trigger event [STH_arsenalOfFreedom_event.4](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.4.md) after 2 days

### Triggers events

- [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.2.md) (`STH_arsenalOfFreedom_event.2`)
- [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.3.md) (`STH_arsenalOfFreedom_event.3`)
- [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.4.md) (`STH_arsenalOfFreedom_event.4`)

## Option 2 of 3: Open a channel, let's negotiate.

Button text key: `STH_arsenalOfFreedom_event.1.b`

### Requires

The option can only be picked if:

- **The owner:**
  - Has Minerals: Amount: more than 999

### Shows if

The option is only shown if:

- **The owner:**
  - Has Minerals: Amount: more than 999

### Effects

- **The owner:**
  - Huge Fixed Minerals Cost: **yes**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_arsenalOfFreedom_event.5](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.5.md) after 2 days
    - **50:**
      - Trigger event [STH_arsenalOfFreedom_event.6](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.6.md) after 2 days

### Triggers events

- [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.5.md) (`STH_arsenalOfFreedom_event.5`)
- [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.6.md) (`STH_arsenalOfFreedom_event.6`)

## Option 3 of 3: The away team is expendable, leave orbit.

Button text key: `STH_arsenalOfFreedom_event.1.c`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - Trigger event [STH_arsenalOfFreedom_event.7](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.7.md) after 2 days
    - **90:**
      - Trigger event [STH_arsenalOfFreedom_event.8](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.8.md) after 2 days

### Triggers events

- [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.7.md) (`STH_arsenalOfFreedom_event.7`)
- [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.8.md) (`STH_arsenalOfFreedom_event.8`)

## Triggers (7)

Events this event fires:

- [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.2.md) (`STH_arsenalOfFreedom_event.2`) - from option 1
- [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.3.md) (`STH_arsenalOfFreedom_event.3`) - from option 1
- [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.4.md) (`STH_arsenalOfFreedom_event.4`) - from option 1
- [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.5.md) (`STH_arsenalOfFreedom_event.5`) - from option 2
- [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.6.md) (`STH_arsenalOfFreedom_event.6`) - from option 2
- [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.7.md) (`STH_arsenalOfFreedom_event.7`) - from option 3
- [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.8.md) (`STH_arsenalOfFreedom_event.8`) - from option 3

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.1.md) (`STH_arsenalOfFreedom_event.1`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.1.md) (`STH_arsenalOfFreedom_event.1`) <- **this event**
- depth 1: [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.2.md) (`STH_arsenalOfFreedom_event.2`)
- depth 1: [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.3.md) (`STH_arsenalOfFreedom_event.3`)
- depth 1: [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.4.md) (`STH_arsenalOfFreedom_event.4`)
- depth 1: [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.5.md) (`STH_arsenalOfFreedom_event.5`)
- depth 1: [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.6.md) (`STH_arsenalOfFreedom_event.6`)
- depth 1: [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.7.md) (`STH_arsenalOfFreedom_event.7`)
- depth 1: [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.8.md) (`STH_arsenalOfFreedom_event.8`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
