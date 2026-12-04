# Report from Starfleet

- **Type:** Event
- **ID:** `STH_hero_mechanics.164`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.164](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.164)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** Report from Starfleet (text key `STH_hero_mechanics.164.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_federationFlag` ([image](https://www.stnewhorizons.org/pictures/federationFlag.webp))
- **Source file:** `STH_hero_mechanics.txt`

## Description

Starfleet has returned from their investigations with a prisoner in tow and ready to hand over to us! It appears the humans have apprehended a pitiful Bajoran terrorist with dreams of harming their former masters, whilst it seems a bit suspicious that this rag-tag group could have caused the amount of damage sustained in the attack a full set of questions by the Obsidian Order should reveal more and flush out the remains of his group and any resources they might have.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Bajoran Rebels Target
  - Remember this as target *"bajoran_rebels_target"*

## Options (1)

1. A most pleasing outcome.

## Option 1 of 1: A most pleasing outcome.

Button text key: `STH_hero_mechanics.164.a`

### Effects

- Gain Influence +100, Unity +200, Energy Credits +2000, Minerals +500, Alloys +4000
- Gain 25 intel on Target "united federation of planets"
- **Target "united federation of planets":**
  - Trigger event [STH_hero_mechanics.165](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.165.md) after 2 days

### Triggers events

- [Response from Cardassia](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.165.md) (`STH_hero_mechanics.165`)

## Triggered By (1)

Events that fire this event:

- [Meeting with Orta](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.160.md) (`STH_hero_mechanics.160`) - via option 1 "Turn Orta over to the Cardassians."

## Triggers (1)

Events this event fires:

- [Response from Cardassia](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.165.md) (`STH_hero_mechanics.165`) - from option 1

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Contact made with Bajorans](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.157.md) (`STH_hero_mechanics.157`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Contact made with Bajorans](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.157.md) (`STH_hero_mechanics.157`)
- depth 1: [Dead End...](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.158.md) (`STH_hero_mechanics.158`)
- depth 1: [Meeting with Orta](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.160.md) (`STH_hero_mechanics.160`)
- depth 2: [Message from Starfleet](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.161.md) (`STH_hero_mechanics.161`)
- depth 2: [Report from Starfleet](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.164.md) (`STH_hero_mechanics.164`) <- **this event**
- depth 3: [Response from Cardassia](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.162.md) (`STH_hero_mechanics.162`)
- depth 3: [Response from Cardassia](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.165.md) (`STH_hero_mechanics.165`)
- depth 4: [The Future of Ensign Ro](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.163.md) (`STH_hero_mechanics.163`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
