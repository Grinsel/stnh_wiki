# Inbound Communications

- **Type:** Event
- **ID:** `STH_expedition_4.514`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.514](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.514)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Inbound Communications (text key `STH_expedition_4.514.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Having discussed the conflict with \[sth_expedition_hero_Leader_1.GetSpeciesName\] we see that nothing can be gained from continued conflict here and whilst we remain unhappy that this situation has occurred, we shall overlook it for now. Take your readings and move on before we change our mind.

## Description variant 2 of 3

We have evaluated the situation tactically and can see that both our ships are evenly matched a battle here today would not be in anyone's best interests, I suggest we both take what we need from this system and depart without the use of weaponary.

## Description variant 3 of 3

Your pathetic attempts to force us to back down have only strengthened our resolve to see the back of your Starship. Leave our space now or we open fire!

## Trigger Conditions

The event can only fire if:

- Is Multiplayer: **no**
- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_hero_Leader_1"* is set
  - Remember this as target *"sth_expedition_hero_Leader_1"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"expedition_4_tresspass_country"* is set
  - Remember this as target *"expedition_4_tresspass_country"*

## Options (3)

1. Take the scan and set course for the next destination.
2. Take the scan and set course for the next destination.
3. Take the scan and set course for the next destination.

## Option 1 of 3: Take the scan and set course for the next destination.

Button text key: `STH_expedition.514.a`

### Shows if

The option is only shown if:

- Country flag *"STH_expedition_4_512_a"* is set

### Effects

- **Target "sth expedition hero Leader 1":**
  - +150 Add Experience
- Apply opinion modifier *"opinion_small_boost"* towards Target "expedition 4 tresspass country"
- **Target "expedition 4 tresspass country":**
  - Apply opinion modifier *"opinion_small_boost"* towards The root scope

## Option 2 of 3: Take the scan and set course for the next destination.

Button text key: `STH_expedition.514.a`

### Shows if

The option is only shown if:

- Country flag *"STH_expedition_4_512_b"* is set

### Effects

- **Target "sth expedition hero Leader 1":**
  - +150 Add Experience
- Apply opinion modifier *"opinion_small_boost"* towards Target "expedition 4 tresspass country"
- **Add Trust:**
  - `amount = 25`
  - Who: Event Target:Expedition 4 Tresspass Country
- **Target "expedition 4 tresspass country":**
  - **Add Trust:**
    - `amount = 25`
    - Who: Root
  - Apply opinion modifier *"opinion_small_boost"* towards The root scope

## Option 3 of 3: Take the scan and set course for the next destination.

Button text key: `STH_expedition.514.a`

### Shows if

The option is only shown if:

- Country flag *"STH_expedition_4_512_c"* is set

### Effects

- **Target "sth expedition hero Leader 1":**
  - +150 Add Experience
- Apply opinion modifier *"opinion_small_boost"* towards Target "expedition 4 tresspass country"
- **Add Trust:**
  - `amount = 25`
  - Who: Event Target:Expedition 4 Tresspass Country
- **Target "expedition 4 tresspass country":**
  - **Add Trust:**
    - `amount = 30`
    - Who: Root
  - Apply opinion modifier *"opinion_concerned"* towards Target "expedition 4 tresspass country"

## Triggered By (1)

Events that fire this event:

- [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_expedition_4.511.md) (`STH_expedition_4.511`) - via option 2 "Confront.", option 3 "Negotiate."

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [`STH_expedition_4.426`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.426.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_4.426`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.426.md)
- depth 1: [Ship Approaching](https://www.stnewhorizons.org/ai/events/STH_expedition_4.510.md) (`STH_expedition_4.510`)
- depth 2: [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_expedition_4.511.md) (`STH_expedition_4.511`)
- depth 3: [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_expedition_4.514.md) (`STH_expedition_4.514`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
