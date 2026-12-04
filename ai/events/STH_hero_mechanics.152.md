# Incoming Message from Cardassia Prime

- **Type:** Event
- **ID:** `STH_hero_mechanics.152`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.152](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.152)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** Incoming Message from Cardassia Prime (text key `STH_hero_mechanics.152.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_hero_mechanics.txt`

## Description

Greetings Starfleet, you will no doubt by now be aware of the callous attack on our innocent civilians on the peaceful colony world of \[bajoran_rebels_target.GetName\].

Our reports suggest that your 'allies' the Bajorans have not moved on from the events of the past and continue to habour a grudge for the missgivings of the past. We invite you to deal with this situation before we send our fleets in to make a more permanent solution.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Bajoran Rebels Target
  - Remember this as target *"bajoran_rebels_target"*

## Options (3)

1. We shall investigate.
2. We do not follow your orders Cardassian.
3. We condemn the Bajoran Republic.

## Option 1 of 3: We shall investigate.

Button text key: `STH_hero_mechanics.152.a`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- **Target "cardassian union":**
  - Trigger event [STH_hero_mechanics.155](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.155.md) after 1 days
- Trigger event [STH_hero_mechanics.156](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.156.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [Federations wishes to investigate](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.155.md) (`STH_hero_mechanics.155`)
- [Ro Laren](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.156.md) (`STH_hero_mechanics.156`)

## Option 2 of 3: We do not follow your orders Cardassian.

Button text key: `STH_hero_mechanics.152.b`

### Effects

- **Target "cardassian union":**
  - Apply opinion modifier *"opinion_took_in_rebels"* towards Target "united federation of planets"
  - **Add Casus Belli:**
    - Type: Cb Revenge
    - Who: Event Target:United Federation Of Planets
    - `days = 360`
  - Trigger event [STH_hero_mechanics.153](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.153.md) after 1 days

### Triggers events

- [Federation refuse our Request](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.153.md) (`STH_hero_mechanics.153`)

## Option 3 of 3: We condemn the Bajoran Republic.

Button text key: `STH_hero_mechanics.152.c`

### Effects

- **Target "bajoran republic":**
  - Apply opinion modifier *"opinion_insult"* towards Target "united federation of planets"
  - **Add Trust:**
    - Who: Event Target:United Federation Of Planets
    - `amount = -100`
- **Target "cardassian union":**
  - Apply opinion modifier *"opinion_large_boost"* towards Target "united federation of planets"
  - **Add Trust:**
    - Who: Event Target:United Federation Of Planets
    - `amount = 100`
  - Trigger event [STH_hero_mechanics.154](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.154.md) after 1 days

### Triggers events

- [Federation condemns the Bajoran Republic](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.154.md) (`STH_hero_mechanics.154`)

## Triggered By (1)

Events that fire this event:

- [Terrorist Attack on \[bajoran_rebels_target.GetName\]](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.150.md) (`STH_hero_mechanics.150`) - via option 1 "Tell the Federation to keep their pets in line."

## Triggers (4)

Events this event fires:

- [Federation refuse our Request](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.153.md) (`STH_hero_mechanics.153`) - from option 2
- [Federation condemns the Bajoran Republic](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.154.md) (`STH_hero_mechanics.154`) - from option 3
- [Federations wishes to investigate](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.155.md) (`STH_hero_mechanics.155`) - from option 1
- [Ro Laren](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.156.md) (`STH_hero_mechanics.156`) - from option 1

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Terrorist Attack on \[bajoran_rebels_target.GetName\]](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.150.md) (`STH_hero_mechanics.150`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Terrorist Attack on \[bajoran_rebels_target.GetName\]](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.150.md) (`STH_hero_mechanics.150`)
- depth 1: [Cardassian planet attacked](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.151.md) (`STH_hero_mechanics.151`)
- depth 1: [Incoming Message from Cardassia Prime](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.152.md) (`STH_hero_mechanics.152`) <- **this event**
- depth 2: [Federation refuse our Request](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.153.md) (`STH_hero_mechanics.153`)
- depth 2: [Federation condemns the Bajoran Republic](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.154.md) (`STH_hero_mechanics.154`)
- depth 2: [Federations wishes to investigate](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.155.md) (`STH_hero_mechanics.155`)
- depth 2: [Ro Laren](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.156.md) (`STH_hero_mechanics.156`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
