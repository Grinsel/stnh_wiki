# The Expanse

- **Type:** Event
- **ID:** `STH_united_earth_story.41`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.41](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.41)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** The Expanse (text key `STH_united_earth_story.41.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_expanseKumari2` ([image](https://www.stnewhorizons.org/pictures/expanseKumari2.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description

Accepting the Andorians help pleases Shran, whose crew spends the next few days upgrading various systems aboard the Enterprise.

\[xindi_probe_leader.GetName\] and Shran devise a plan to capture the prototype weapon by using the Enterprise as bait to lure the Xindi patrol vessels away before allowing the Kumari to beam the weapon onboard and disarm it.

The mission is successful, and the two vessels rendezvous in the system's Oort cloud to jointly investigate the workings of the weapon.

Several undetected safety protocols are tripped however, and both vessels narrowly avoid destruction as the weapon triggers an overload of its Kemocite-laced energy emitters. The Kumari is heavily damaged, and Commander Shran is forced to accept the assignment of a small contingent of Enterprise engineers to help the vessel limp back to Andorian space.

Initial scans of the weapon reveal a number of potential weaknesses, however no clues as to the location of any further prototypes.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"andorian_empire"* is set
    - Is AI-controlled
  - Apply opinion modifier *"opinion_large_boost"* towards The root scope
- Set country flag *"expanseShranHelped"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_united_earth_story.41.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_united_earth_story.43](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.43.md) after 90 days (random delay up to 20 days)

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.43.md) (`STH_united_earth_story.43`)

## Triggered By (1)

Events that fire this event:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.39.md) (`STH_united_earth_story.39`) - via option 2 "Accept assistance."

## Triggers (1)

Events this event fires:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.43.md) (`STH_united_earth_story.43`) - from option 1

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [`STH_united_earth_story.10`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.10.md); this event is at depth 11.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_united_earth_story.10`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.10.md)
- depth 1: [Alien Probe](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.14.md) (`STH_united_earth_story.14`)
- depth 2: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.15.md) (`STH_united_earth_story.15`)
- depth 3: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.16.md) (`STH_united_earth_story.16`)
- depth 4: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.17.md) (`STH_united_earth_story.17`)
- depth 5: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.30.md) (`STH_united_earth_story.30`)
- depth 6: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.31.md) (`STH_united_earth_story.31`)
- depth 7: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.32.md) (`STH_united_earth_story.32`)
- depth 8: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.35.md) (`STH_united_earth_story.35`)
- depth 9: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.36.md) (`STH_united_earth_story.36`)
- depth 10: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.39.md) (`STH_united_earth_story.39`)
- depth 11: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.41.md) (`STH_united_earth_story.41`) <- **this event**

## Flags set by this event

`expanseShranHelped`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
