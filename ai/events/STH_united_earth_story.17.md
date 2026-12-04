# The Expanse

- **Type:** Event
- **ID:** `STH_united_earth_story.17`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.17](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.17)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** The Expanse (text key `STH_united_earth_story.17.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_expanseKessick2` ([image](https://www.stnewhorizons.org/pictures/expanseKessick2.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description

Captain \[xindi_probe_leader.GetName\] leads a team into the mining facility to question the Xindi worker - a male named Kessick - after having transferred a small sum to the mining facility administrator.

Kessick knows nothing of the probe that attacked \[Root.Capital.GetName\], however he is willing to offer the location of the Xindi homeworld on the condition that the Captain helps free him from his contract, which comes close to slavery. He warns that the facility administrator will likely attempt to enslave \[xindi_probe_leader.GetName\] and the Enterprise crew in the facility to.

Agreeing to help Kessick escape \[xindi_probe_leader.GetName\]'s team follows through the bowels of the facility until at last they reach a section where the Enterprise's transporters are able to penetrate, however a facility security team ambushes them, mortally wounding Kessick before the transporters complete their cycle.

Back on the ship, the dying Xindi reveals the location of the Xindi homeworld and that six separate species of Xindi evolved there including Primates like himself.

## Options (1)

1. Set a course for the Xindi homeworld.

## Option 1 of 1: Set a course for the Xindi homeworld.

Button text key: `STH_united_earth_story.17.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_united_earth_story.30](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.30.md) after 20 days (random delay up to 10 days)

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.30.md) (`STH_united_earth_story.30`)

## Triggered By (1)

Events that fire this event:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.16.md) (`STH_united_earth_story.16`) - via option 2 "Meet with the Xindi worker."

## Triggers (1)

Events this event fires:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.30.md) (`STH_united_earth_story.30`) - from option 1

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [`STH_united_earth_story.10`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.10.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_united_earth_story.10`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.10.md)
- depth 1: [Alien Probe](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.14.md) (`STH_united_earth_story.14`)
- depth 2: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.15.md) (`STH_united_earth_story.15`)
- depth 3: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.16.md) (`STH_united_earth_story.16`)
- depth 4: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.17.md) (`STH_united_earth_story.17`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
