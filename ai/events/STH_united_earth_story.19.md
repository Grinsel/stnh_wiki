# The Expanse

- **Type:** Event
- **ID:** `STH_united_earth_story.19`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.19](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.19)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** The Expanse (text key `STH_united_earth_story.19.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_expanseKessick3` ([image](https://www.stnewhorizons.org/pictures/expanseKessick3.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description

The mining facility administrator appears surprised that Captain \[xindi_probe_leader.GetName\] would meet his price, but agrees to transfer the Xindi worker to the Enterprise after payment is made in full.

After being brought to the Enterprise the worker - a male named Kessick - expresses his gratitude at being freed from what he describes as slave labour in the mining facility.

On questioning, Kessick appears to know nothing of the attack on \[Root.Capital.GetName\] but does confirm the location of the Xindi homeworld and that six separate species of Xindi evolved there.

Having provided this information, Captain \[xindi_probe_leader.GetName\] agrees to transfer Kessick to a passing cargo vessel which agrees to take him on as crew.

## Options (1)

1. Set a course for the Xindi homeworld.

## Option 1 of 1: Set a course for the Xindi homeworld.

Button text key: `STH_united_earth_story.19.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_united_earth_story.30](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.30.md) after 20 days (random delay up to 10 days)

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.30.md) (`STH_united_earth_story.30`)

## Triggered By (1)

Events that fire this event:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.16.md) (`STH_united_earth_story.16`) - via option 3 "Offer to purchase Xindi worker's contract."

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
- depth 4: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.19.md) (`STH_united_earth_story.19`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
