# Colony Saved

- **Type:** Event
- **ID:** `STH_klingon_story.3012`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.3012](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.3012)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Colony Saved (text key `STH_klingon_story.3012.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

Chancellor \[Root.ruler.GetName\] it pleases me to report that our forces have fended off the attack on \[narendra_destination.GetName\], however, I must say that our forces would not have been able to reach the colony in time if it was not for an act of true honour and bravery from the Captain and crew of one Starfleet ship which sacrificed itself to hold off the attackers.

This act would have granted any Klingon passage to the halls of Sto-Vo-Kor, yet for it to be done by outsiders is truly a noble act and maybe demonstrates we have been wrong about the hearts of our Federation neighbours.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Has Total Skill: more than 1
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 100`
      - Leader flag *"moghLeader"* is set
  - Remember this as target *"klingon_narendra_leader"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Narendra Planet
  - Remember this as target *"narendra_destination"*

## Options (2)

1. They should be honoured as great warriors.
2. It was a fine act, no more.

## Option 1 of 2: They should be honoured as great warriors.

Button text key: `STH_klingon_story.3012.a`

### Effects

- Set country flag *"narendra_3_kdf_sacrifice"*
- Apply opinion modifier *"opinion_sacrificed_for_us"* towards Target "united federation of planets"
- **Add Trust:**
  - `amount = 100`
  - Who: Event Target:United Federation Of Planets
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_federation_of_planets"* is set
    - Set country flag *"narendra_3_ufp_pleased_1"*
    - Trigger event [STH_klingon_story.3013](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3013.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [Incoming Message from Qo'noS](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3013.md) (`STH_klingon_story.3013`)

### Flags set

`narendra_3_kdf_sacrifice`, `narendra_3_ufp_pleased_1`

## Option 2 of 2: It was a fine act, no more.

Button text key: `STH_klingon_story.3012.b`

### Effects

- Set country flag *"narendra_3_kdf_sacrifice"*
- Apply opinion modifier *"opinion_large_boost"* towards Target "united federation of planets"
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_federation_of_planets"* is set
    - Set country flag *"narendra_3_ufp_pleased_2"*
    - Trigger event [STH_klingon_story.3013](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3013.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [Incoming Message from Qo'noS](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3013.md) (`STH_klingon_story.3013`)

### Flags set

`narendra_3_kdf_sacrifice`, `narendra_3_ufp_pleased_2`

## Triggered By (1)

Events that fire this event:

- [\[FromFrom.GetName\] destroyed defending the Klingons](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3010.md) (`STH_klingon_story.3010`) - via option 1 "They gave their lives to save others."

## Triggers (1)

Events this event fires:

- [Incoming Message from Qo'noS](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3013.md) (`STH_klingon_story.3013`) - from option 1, option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 14.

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
- depth 14: [Colony Saved](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3012.md) (`STH_klingon_story.3012`) <- **this event**

## Flags set by this event

`narendra_3_kdf_sacrifice`, `narendra_3_ufp_pleased_1`, `narendra_3_ufp_pleased_2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
