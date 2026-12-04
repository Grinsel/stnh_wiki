# Federation refuse our Request

- **Type:** Event
- **ID:** `STH_hero_mechanics.153`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.153](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.153)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** Federation refuse our Request (text key `STH_hero_mechanics.153.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_federationFlag` ([image](https://www.stnewhorizons.org/pictures/federationFlag.webp))
- **Source file:** `STH_hero_mechanics.txt`

## Description

Those cowards in the Federation have refused to condemn those Bajoran fools and will not stand with Cardassia in the face of these attacks. This insult will not go unpunished or forgotten by those on Cardassia Prime.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Bajoran Rebels Target
  - Remember this as target *"bajoran_rebels_target"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered By (1)

Events that fire this event:

- [Incoming Message from Cardassia Prime](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.152.md) (`STH_hero_mechanics.152`) - via option 2 "We do not follow your orders Cardassian."

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Terrorist Attack on \[bajoran_rebels_target.GetName\]](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.150.md) (`STH_hero_mechanics.150`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Terrorist Attack on \[bajoran_rebels_target.GetName\]](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.150.md) (`STH_hero_mechanics.150`)
- depth 1: [Cardassian planet attacked](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.151.md) (`STH_hero_mechanics.151`)
- depth 1: [Incoming Message from Cardassia Prime](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.152.md) (`STH_hero_mechanics.152`)
- depth 2: [Federation refuse our Request](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.153.md) (`STH_hero_mechanics.153`) <- **this event**
- depth 2: [Federation condemns the Bajoran Republic](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.154.md) (`STH_hero_mechanics.154`)
- depth 2: [Federations wishes to investigate](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.155.md) (`STH_hero_mechanics.155`)
- depth 2: [Ro Laren](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.156.md) (`STH_hero_mechanics.156`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
