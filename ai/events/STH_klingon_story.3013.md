# Incoming Message from Qo'noS

- **Type:** Event
- **ID:** `STH_klingon_story.3013`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.3013](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.3013)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Incoming Message from Qo'noS (text key `STH_klingon_story.3013.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Greetings \[Root.GetRulerTitle\] \[Root.GetRulerName\], I bring you thanks and gratitude from your new friends in the Klingon Empire, it is rare that we come across the values that our warriors embody in outsiders, and yet the sacrifice from your crew would be worthy of songs in the halls of our honoured dead.

Perhaps we have miss-judged your species, you have earned our grudging respect for your actions this day.

\[klingon_empire.ruler.GetName\] out.

## Description variant 2 of 2

Greetings \[Root.GetRulerTitle\] \[Root.GetRulerName\], the Empire notes and offers its thanks for the role your ship played in defeating the attack against our colony. Our warriors battling side by side, demonstrate that perhaps you are a more honorable species than we originally thought.

## Options (1)

1. Thank you.

## Option 1 of 1: Thank you.

Button text key: `STH_klingon_story.3013.a`

### Effects

- Large Scaling Unity Reward: **yes**
- Apply opinion modifier *"opinion_large_boost"* towards Target "klingon empire"
- **Add Trust:**
  - `amount = 50`
  - Who: Event Target:Klingon Empire

## Triggered By (1)

Events that fire this event:

- [Colony Saved](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3012.md) (`STH_klingon_story.3012`) - via option 1 "They should be honoured as great warriors.", option 2 "It was a fine act, no more."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 15.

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
- depth 12: [Starfleet Intervenes](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3011.md) (`STH_klingon_story.3011`)
- depth 13: [\[FromFrom.GetName\] destroyed defending the Klingons](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3010.md) (`STH_klingon_story.3010`)
- depth 14: [Colony Saved](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3012.md) (`STH_klingon_story.3012`)
- depth 15: [Incoming Message from Qo'noS](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3013.md) (`STH_klingon_story.3013`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
