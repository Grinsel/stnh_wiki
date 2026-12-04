# Response from Cardassia

- **Type:** Event
- **ID:** `STH_hero_mechanics.165`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.165](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.165)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** Response from Cardassia (text key `STH_hero_mechanics.165.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_hero_mechanics.txt`

## Description

Greetings \[Root.GetLeaderName\], we thank you for turning over your captive and are pleased by your cooperation and assistance during this unfortunate event. Rest assured our operatives will take this investigation from here and we will see no further attacks from this group.

Incoming Message: From Ensign Ro Lare... Please accept this message as formal resignation from Starfleet, and you can all formally go to he... Message Terminates.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Bajoran Rebels Target
  - Remember this as target *"bajoran_rebels_target"*

## Options (1)

1. We understand.

## Option 1 of 1: We understand.

Button text key: `STH_hero_mechanics.162.a`

### Effects

- **Target "cardassian union":**
  - Apply opinion modifier *"opinion_common_ground"* towards Target "united federation of planets"

## Triggered By (1)

Events that fire this event:

- [Report from Starfleet](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.164.md) (`STH_hero_mechanics.164`) - via option 1 "A most pleasing outcome."

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Contact made with Bajorans](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.157.md) (`STH_hero_mechanics.157`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Contact made with Bajorans](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.157.md) (`STH_hero_mechanics.157`)
- depth 1: [Dead End...](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.158.md) (`STH_hero_mechanics.158`)
- depth 1: [Meeting with Orta](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.160.md) (`STH_hero_mechanics.160`)
- depth 2: [Message from Starfleet](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.161.md) (`STH_hero_mechanics.161`)
- depth 2: [Report from Starfleet](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.164.md) (`STH_hero_mechanics.164`)
- depth 3: [Response from Cardassia](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.162.md) (`STH_hero_mechanics.162`)
- depth 3: [Response from Cardassia](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.165.md) (`STH_hero_mechanics.165`) <- **this event**
- depth 4: [The Future of Ensign Ro](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.163.md) (`STH_hero_mechanics.163`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
