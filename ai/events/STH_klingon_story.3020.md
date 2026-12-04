# Attacking Force Defeated

- **Type:** Event
- **ID:** `STH_klingon_story.3020`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.3020](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.3020)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Attacking Force Defeated (text key `STH_klingon_story.3020.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

Our forces have successfully routed the attack against the Klingon colony, saving the lives of the civilians on the planet below.

The Empire has not been forthcoming in explaining what has prompted this attack, or who was behind the assault on their planet.

In true Klingon fashion we shall wait to see if we even receive a thank you.

## Trigger Conditions

The event can only fire if:

- Global flag *"narendra_3_ongoing"* is set
- Country flag *"united_federation_of_planets"* is set
- **FromFromFrom:**
  - Fleet flag *"romulan_narendra_fleet"* is set
- **From:**
  - Country flag *"romulan_narendra_country"* is set

## Options (1)

1. A fine victory.

## Option 1 of 1: A fine victory.

Button text key: `STH_klingon_story.3020.a`

### Effects

- Remove global flag *"narendra_3_ongoing"*
- **Add Trust:**
  - `amount = 50`
  - Who: Event Target:Klingon Empire
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_empire"* is set
    - Trigger event [STH_klingon_story.3021](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3021.md) after 2 days
  - **From:**
    - Destroy country: yes
  - **Target "romulan star empire":**
    - Trigger event [STH_klingon_story.3022](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3022.md) after 2 days

### Triggers events

- [Starfleet Aids us in Battle](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3021.md) (`STH_klingon_story.3021`)
- [Starfleet defeats our ships](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3022.md) (`STH_klingon_story.3022`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (2)

Events this event fires:

- [Starfleet Aids us in Battle](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3021.md) (`STH_klingon_story.3021`) - from option 1
- [Starfleet defeats our ships](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3022.md) (`STH_klingon_story.3022`) - from option 1

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Attacking Force Defeated](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3020.md) (`STH_klingon_story.3020`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Attacking Force Defeated](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3020.md) (`STH_klingon_story.3020`) <- **this event**
- depth 1: [Starfleet Aids us in Battle](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3021.md) (`STH_klingon_story.3021`)
- depth 1: [Starfleet defeats our ships](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3022.md) (`STH_klingon_story.3022`)
- depth 2: [Incoming Message from Qo'noS](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3023.md) (`STH_klingon_story.3023`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
