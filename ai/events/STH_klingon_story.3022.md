# Starfleet defeats our ships

- **Type:** Event
- **ID:** `STH_klingon_story.3022`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.3022](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.3022)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Starfleet defeats our ships (text key `STH_klingon_story.3022.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_battle_of_narendra_2` ([image](https://www.stnewhorizons.org/pictures/battle_of_narendra_2.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

We have received word from our forces in Klingon Space, it appears the humans once interfered in our affairs and with the help of the Klingons they have destroyed our fleet.

Once again the Federation has caused us problems, one day they will truly pay for their insolence.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set

## Options (1)

1. Starfleet will pay.

## Option 1 of 1: Starfleet will pay.

Button text key: `STH_klingon_story.3011.a`

### Effects

- **Add Trust:**
  - `amount = -50`
  - Who: Event Target:United Federation Of Planets
- Apply opinion modifier *"opinion_outraged"* towards Target "united federation of planets"

## Triggered By (1)

Events that fire this event:

- [Attacking Force Defeated](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3020.md) (`STH_klingon_story.3020`) - via option 1 "A fine victory."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Attacking Force Defeated](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3020.md) (`STH_klingon_story.3020`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Attacking Force Defeated](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3020.md) (`STH_klingon_story.3020`)
- depth 1: [Starfleet Aids us in Battle](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3021.md) (`STH_klingon_story.3021`)
- depth 1: [Starfleet defeats our ships](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3022.md) (`STH_klingon_story.3022`) <- **this event**
- depth 2: [Incoming Message from Qo'noS](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3023.md) (`STH_klingon_story.3023`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
