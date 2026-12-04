# Attack Successfully completed

- **Type:** Event
- **ID:** `STH_klingon_story.3003`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.3003](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.3003)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Attack Successfully completed (text key `STH_klingon_story.3003.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_battle_of_narendra_1` ([image](https://www.stnewhorizons.org/pictures/battle_of_narendra_1.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

Our agents report that they have successfully delivered their attack against the Klingon colony, the first wave of the attack has dealt a devastating blow to the colony's defenses and military installations. The strike force remains undetected and will launch a further attack the moment the next window arrives.

## Options (1)

1. Marvellous work.

## Option 1 of 1: Marvellous work.

Button text key: `STH_klingon_story.3003.a`

### Effects

- Gain Alloys +15000, Influence +5000, Unity +250, Dilithium +1500
- Apply opinion modifier *"opinion_old_grievances"* towards Target "klingon empire"

## Triggered By (1)

Events that fire this event:

- [Disrespect from the Klingons](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3002.md) (`STH_klingon_story.3002`) - via option 1 "Destroy the Colony."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [`STH_klingon_story.3000`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3000.md)
- depth 5: [Celebration of a Local Hero](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3001.md) (`STH_klingon_story.3001`)
- depth 6: [Disrespect from the Klingons](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3002.md) (`STH_klingon_story.3002`)
- depth 7: [Attack Successfully completed](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3003.md) (`STH_klingon_story.3003`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
