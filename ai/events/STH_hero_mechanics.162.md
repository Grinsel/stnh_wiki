# Response from Cardassia

- **Type:** Event
- **ID:** `STH_hero_mechanics.162`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.162](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.162)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** Response from Cardassia (text key `STH_hero_mechanics.162.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_hero_mechanics.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

We have listened to your 'statement' Starfleet and whilst many would believe your statements you will find that the Cardassian Union is not so easily fooled by lies, we will continue the search for the terrorist cells without your aid, but we at least acknowledge you attempted to help us. Should these attacks continue you will find that we are not so cautious in how we respond.

Until we are next forced to speak.

## Description variant 2 of 2

We have read your report, perhaps we had too much confidence in your ability to track down those responsible, but we suppose you did your best given your limited abilities. We shall continue our investigations internally and let it be known if any of our agents... or your agents are acting against the Central Government then they will be dealt with severely.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Bajoran Rebels Target
  - Remember this as target *"bajoran_rebels_target"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - Remember this as target *"cardassian_union_ruler"*

## Options (2)

1. We understand.
2. If you say so Cardassian.

## Option 1 of 2: We understand.

Button text key: `STH_hero_mechanics.162.a`

### Effects

- **Target "cardassian union":**
  - Apply opinion modifier *"opinion_common_ground"* towards Target "united federation of planets"
- Trigger event [STH_hero_mechanics.163](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.163.md) after 2 days

### Triggers events

- [The Future of Ensign Ro](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.163.md) (`STH_hero_mechanics.163`)

## Option 2 of 2: If you say so Cardassian.

Button text key: `STH_hero_mechanics.162.b`

### Effects

- **Add Trust:**
  - Who: Event Target:Cardassian Union
  - `amount = -20`
- **Target "cardassian union":**
  - **Add Trust:**
    - Who: Event Target:United Federation Of Planets
    - `amount = -10`
  - Apply opinion modifier *"opinion_common_ground"* towards Target "united federation of planets"
- Trigger event [STH_hero_mechanics.163](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.163.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [The Future of Ensign Ro](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.163.md) (`STH_hero_mechanics.163`)

## Triggered By (1)

Events that fire this event:

- [Message from Starfleet](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.161.md) (`STH_hero_mechanics.161`) - via option 1 "Starfleet cover up no doubt.", option 2 "Instruct the Order to deal with it."

## Triggers (1)

Events this event fires:

- [The Future of Ensign Ro](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.163.md) (`STH_hero_mechanics.163`) - from option 1, option 2

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Contact made with Bajorans](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.157.md) (`STH_hero_mechanics.157`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Contact made with Bajorans](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.157.md) (`STH_hero_mechanics.157`)
- depth 1: [Dead End...](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.158.md) (`STH_hero_mechanics.158`)
- depth 1: [Meeting with Orta](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.160.md) (`STH_hero_mechanics.160`)
- depth 2: [Message from Starfleet](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.161.md) (`STH_hero_mechanics.161`)
- depth 2: [Report from Starfleet](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.164.md) (`STH_hero_mechanics.164`)
- depth 3: [Response from Cardassia](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.162.md) (`STH_hero_mechanics.162`) <- **this event**
- depth 3: [Response from Cardassia](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.165.md) (`STH_hero_mechanics.165`)
- depth 4: [The Future of Ensign Ro](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.163.md) (`STH_hero_mechanics.163`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
