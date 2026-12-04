# The Expanse

- **Type:** Event
- **ID:** `STH_united_earth_story.33`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.33](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.33)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** The Expanse (text key `STH_united_earth_story.33.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_expanseSeleya2` ([image](https://www.stnewhorizons.org/pictures/expanseSeleya2.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description

Captain \[xindi_probe_leader.GetName\] orders the Enterprise medical staff to exhaust all options to provide a cure to the psychotic Vulcans on the Seleya, while the away team reinforces their position in the control room.

Nearly a day passes before a series of potential cures are provided, however all require testing. Selecting the most likely antidote, a medical team distribute the concoction of Trellium-D neutralising agents through the life support umbilical connections on the Seleya's starboard docking port.

Within minutes the entire crew of the Seleya is unconscious, allowing the away team to exit the control room. Several hours pass and the crew begin to awaken again, showing no signs of their previous behaviour.

The surviving senior staff of the Seleya express their appreciation for the Enterprise's efforts, and promise to petition the Vulcan government to assist in the \[Root.GetName\]'s search for a solution to the Xindi crisis, as soon as the Seleya effects repairs.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"expanseHelpedVulcansWin"*
- **Pick a random country:**
  - **Where:**
    - Is a Vulcan story empire
  - Apply opinion modifier *"opinion_medium_boost"* towards The root scope

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_united_earth_story.33.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_united_earth_story.35](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.35.md) after 90 days (random delay up to 20 days)

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.35.md) (`STH_united_earth_story.35`)

## Triggered By (1)

Events that fire this event:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.31.md) (`STH_united_earth_story.31`) - via option 2 "Investigate a possible cure."

## Triggers (1)

Events this event fires:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.35.md) (`STH_united_earth_story.35`) - from option 1

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [`STH_united_earth_story.10`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.10.md); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_united_earth_story.10`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.10.md)
- depth 1: [Alien Probe](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.14.md) (`STH_united_earth_story.14`)
- depth 2: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.15.md) (`STH_united_earth_story.15`)
- depth 3: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.16.md) (`STH_united_earth_story.16`)
- depth 4: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.17.md) (`STH_united_earth_story.17`)
- depth 5: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.30.md) (`STH_united_earth_story.30`)
- depth 6: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.31.md) (`STH_united_earth_story.31`)
- depth 7: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.33.md) (`STH_united_earth_story.33`) <- **this event**

## Flags set by this event

`expanseHelpedVulcansWin`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
