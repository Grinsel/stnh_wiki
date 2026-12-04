# Contact made with Bajorans

- **Type:** Event
- **ID:** `STH_hero_mechanics.157`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.157](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.157)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** Contact made with Bajorans (text key `STH_hero_mechanics.157.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_ensign_ro` ([image](https://www.stnewhorizons.org/pictures/ensign_ro.webp))
- **Source file:** `STH_hero_mechanics.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

We have made contact with a respected Bajoran leader named Keeve Falor, who has become the senior member of this small colony of Bajorans displaced during their struggle with Cardassian. Keeve could provide valuable intel on who has been organising these attacks on Cardassian settlements, however, Ensign Ro recommends that we disregard this valuable lead and locate a made known only as Orta.

It is unclear where she obtained this information from or how reliable her sources are, but following an unverified source would be risky.

## Description variant 2 of 2

We have made contact with a respected Bajoran leader named Keeve Falor, who has become the senior member of this small colony of Bajorans displaced during their struggle with Cardassian. Keeve could provide valuable intel on who has been organising these attacks on Cardassian settlements.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Bajoran Rebels Target
  - Remember this as target *"bajoran_rebels_target"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"ensign_ro_leader"* is set
  - Remember this as target *"ensign_ro_leader"*
  - Lose trait: **On Assignment**

## Options (3)

1. Reach out to Keeve Falor.
2. Reach out to Keeve Falor.
3. Reach out to 'Orta'.

## Option 1 of 3: Reach out to Keeve Falor.

Button text key: `STH_hero_mechanics.157.b`

### Shows if

The option is only shown if:

- Country flag *"hero_mission_ro_laren_no"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_hero_mechanics.158](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.158.md) after 1 days

### Triggers events

- [Dead End...](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.158.md) (`STH_hero_mechanics.158`)

## Option 2 of 3: Reach out to Keeve Falor.

Button text key: `STH_hero_mechanics.157.b`

### Shows if

The option is only shown if:

- Country flag *"hero_mission_ro_laren_yes"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_hero_mechanics.158](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.158.md) after 1 days

### Triggers events

- [Dead End...](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.158.md) (`STH_hero_mechanics.158`)

## Option 3 of 3: Reach out to 'Orta'.

Button text key: `STH_hero_mechanics.157.a`

### Shows if

The option is only shown if:

- Country flag *"hero_mission_ro_laren_yes"* is set

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_hero_mechanics.160](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.160.md) after 1 days

### Triggers events

- [Meeting with Orta](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.160.md) (`STH_hero_mechanics.160`)

## Triggers (2)

Events this event fires:

- [Dead End...](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.158.md) (`STH_hero_mechanics.158`) - from option 1, option 2
- [Meeting with Orta](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.160.md) (`STH_hero_mechanics.160`) - from option 3

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Contact made with Bajorans](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.157.md) (`STH_hero_mechanics.157`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Contact made with Bajorans](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.157.md) (`STH_hero_mechanics.157`) <- **this event**
- depth 1: [Dead End...](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.158.md) (`STH_hero_mechanics.158`)
- depth 1: [Meeting with Orta](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.160.md) (`STH_hero_mechanics.160`)
- depth 2: [Message from Starfleet](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.161.md) (`STH_hero_mechanics.161`)
- depth 2: [Report from Starfleet](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.164.md) (`STH_hero_mechanics.164`)
- depth 3: [Response from Cardassia](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.162.md) (`STH_hero_mechanics.162`)
- depth 3: [Response from Cardassia](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.165.md) (`STH_hero_mechanics.165`)
- depth 4: [The Future of Ensign Ro](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.163.md) (`STH_hero_mechanics.163`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
