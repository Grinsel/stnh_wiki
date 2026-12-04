# Toy Factory

- **Type:** Event
- **ID:** `anomaly.3080`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3080](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3080)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Toy Factory (text key `anomaly.3080.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_ancient_alien_temple` ([image](https://www.stnewhorizons.org/pictures/ancient_alien_temple.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

There are structures on \[From.GetName\], though most are less than ruins and more akin to rubble. The \[Root.GetName\]'s initial pass over the planet reveals only one building that can be considered intact, seemingly spared whatever calamity robbed \[From.GetName\] of its buildings and builders alike.

This is the source of the noise.

Not only is the building intact, reports Science Officer \[Root.GetLeaderName\], but it is active.

It is a production facility of some sort, turning plasticine polymers into mute objects of uncertain, but possibly ornamental, purpose. The raw materials and end product are largely uninteresting to the \[Root.Owner.GetName\], but we could doubtlessly stand to learn something from the automated manufacturing process itself.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Trigger event [story.5](https://www.stnewhorizons.org/ai/events/story.5.md) after 30 days

## Options (1)

1. Perhaps we should establish a foothold and observe.

## Option 1 of 1: Perhaps we should establish a foothold and observe.

Button text key: `anomaly.3080.a`

**Tooltip:** *Adds an Alien Toy Factory to \[From.GetName\].* (key `anomaly.3080.a.tooltip`)

### Effects

- **The source:**
  - Add deposit: **Toy Factory Complex**

## Triggers (1)

Events this event fires:

- [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Toy Factory](https://www.stnewhorizons.org/ai/events/anomaly.3080.md) (`anomaly.3080`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
