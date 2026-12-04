# Starfleet Intervenes

- **Type:** Event
- **ID:** `STH_klingon_story.3011`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.3011](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.3011)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Starfleet Intervenes (text key `STH_klingon_story.3011.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_battle_of_narendra_2` ([image](https://www.stnewhorizons.org/pictures/battle_of_narendra_2.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

We have received word from our forces in Klingon Space, it appears the humans once interfered in our affairs with their Flagship sacrificing itself to defend the Klingons.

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

## Triggered By (2)

Events that fire this event:

- [Battle of \[narendra_destination.GetName\]](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3009.md) (`STH_klingon_story.3009`) - via option 1 "All Hands Battle Stations."
- [\[FromFrom.GetName\] destroyed defending the Klingons](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3010.md) (`STH_klingon_story.3010`) - via option 1 "They gave their lives to save others."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 12.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [`STH_klingon_story.3000`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3000.md)
- depth 5: [Celebration of a Local Hero](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3001.md) (`STH_klingon_story.3001`)
- depth 6: [Disrespect from the Klingons](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3002.md) (`STH_klingon_story.3002`)
- depth 7: [\[narendra_planet.GetName\] is under attack!](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3004.md) (`STH_klingon_story.3004`)
- depth 8: [\[narendra_planet.GetName\] is under attack!](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3005.md) (`STH_klingon_story.3005`)
- depth 9: [Klingons Call for Help](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3006.md) (`STH_klingon_story.3006`)
- depth 10: [\[This.GetName\] ready to aid the Klingons](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3008.md) (`STH_klingon_story.3008`)
- depth 11: [Battle of \[narendra_destination.GetName\]](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3009.md) (`STH_klingon_story.3009`)
- depth 12: [Starfleet Intervenes](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3011.md) (`STH_klingon_story.3011`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
