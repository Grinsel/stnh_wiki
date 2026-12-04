# Incoming Transmission from Cardassia Prime

- **Type:** Event
- **ID:** `STH_galactic_war.19`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.19](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.19)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** Incoming Transmission from Cardassia Prime (text key `STH_galactic_war.19.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `cardassian_room` ([image](https://www.stnewhorizons.org/pictures/cardassian_room.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

Attention \[Root.GetRulerTitle\] \[Root.GetRulerName\], this is your first and final warning from the Cardassian Union. You will cease all operations along our border, the arming and provokation of your colonists will end immediately and your activities in our border region will hault.

Should you continue to test our resolve you will see that the Cardassian Union has teeth, just ask your recent wounded.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [STH_galactic_war.20](https://www.stnewhorizons.org/ai/events/STH_galactic_war.20.md) after 30 days (random delay up to 10 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - Remember this as target *"cardassian_leader"*

## Options (3)

1. We do not tolerate such threats.
2. Attempt to diffuse the situation.
3. Agree to backdown from the region.

## Option 1 of 3: We do not tolerate such threats.

Button text key: `STH_galactic_war.19.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Apply opinion modifier *"opinion_insult"* towards Target "united federation of planets"
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Federation - Cardassian Border Tension.
    - Set Situation Locked: **no**
    - +15 Add Situation Progress
- **Random Situation:**
  - **Where:**
    - Is Situation Type: Federation - Cardassian Border Tension.
  - Set Situation Locked: **no**
  - +10 Add Situation Progress

## Option 2 of 3: Attempt to diffuse the situation.

Button text key: `STH_galactic_war.19.b`

### Effects

- **Random Situation:**
  - **Where:**
    - Is Situation Type: Federation - Cardassian Border Tension.
  - Set Situation Locked: **no**
  - -10 Add Situation Progress

## Option 3 of 3: Agree to backdown from the region.

Button text key: `STH_galactic_war.19.c`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Apply opinion modifier *"opinion_small_boost"* towards Target "united federation of planets"
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Federation - Cardassian Border Tension.
    - Set Situation Locked: **no**
    - -25 Add Situation Progress

## Triggered By (1)

Events that fire this event:

- [Federation-Cardassian Border Tension](https://www.stnewhorizons.org/ai/events/STH_galactic_war.18.md) (`STH_galactic_war.18`) - via option 1 "Issue a warning."

## Triggers (1)

Events this event fires:

- [Healthcare Emergency declared on \[border_war_plague_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_galactic_war.20.md) (`STH_galactic_war.20`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [`STH_galactic_war.10`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.10.md); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_galactic_war.10`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.10.md)
- depth 1: [Federation-Cardassian Border Tension](https://www.stnewhorizons.org/ai/events/STH_galactic_war.11.md) (`STH_galactic_war.11`)
- depth 2: [Federation War Conference](https://www.stnewhorizons.org/ai/events/STH_galactic_war.12.md) (`STH_galactic_war.12`)
- depth 3: [`STH_galactic_war.13`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.13.md)
- depth 4: [Federation-\[cardassian_federation_border_war_neighbour.GetName\] Peace Summit](https://www.stnewhorizons.org/ai/events/STH_galactic_war.14.md) (`STH_galactic_war.14`)
- depth 5: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_galactic_war.17.md) (`STH_galactic_war.17`)
- depth 6: [Federation-Cardassian Border Tension](https://www.stnewhorizons.org/ai/events/STH_galactic_war.18.md) (`STH_galactic_war.18`)
- depth 7: [Incoming Transmission from Cardassia Prime](https://www.stnewhorizons.org/ai/events/STH_galactic_war.19.md) (`STH_galactic_war.19`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
