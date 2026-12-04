# Debate and Discussion

- **Type:** Event
- **ID:** `anomaly.3130`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3130](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3130)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Debate and Discussion (text key `anomaly.3130.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `GFX_evt_throne_room` ([image](https://www.stnewhorizons.org/pictures/throne_room.webp))
- **Source file:** `anomaly_events_4.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Science Officer \[Root.GetLeaderName\] reports that the \[From.GetPlanetMoon\] \[From.GetName\] was indeed once home to a somewhat advanced civilization, although one that brought about its own end before escaping \[From.GetPlanetMoon\]bound existence. By analyzing the few fragments that could be recovered from the ancient wireless information depots on the surface, the crew of the \[Root.GetName\] have pieced together the narrative of the civilization's demise.

At some point in the distant past, an ideological schism developed over the definitions of the philosophies we today know as collectivism and individualism. While the relevance of these philosophies seems highly questionable to the people of the \[Root.Owner.GetName\], this civilization evidently tore itself apart over the question of which moral stances should be attributed to which ideology.

**Condition** (this text is used if):

- **Hidden:Owner:**
  - **None of these:**
    - Has **Egalitarian** ethic
    - Has **Fanatic Egalitarian** ethic
    - Has **Authoritarian** ethic
    - Has **Fanatic Authoritarian** ethic
    - Has **Gestalt Consciousness** ethic

## Description variant 2 of 3

Science Officer \[Root.GetLeaderName\] reports that the \[From.GetPlanetMoon\] \[From.GetName\] was indeed once home to a somewhat advanced civilization, although one that brought about its own end before escaping \[From.GetPlanetMoon\]bound existence. By analyzing the few fragments that could be recovered from the ancient wireless information depots on the surface, the crew of the \[Root.GetName\] have pieced together the narrative of the civilization's demise.

At some point in the distant past, an ideological schism developed over the definitions of the philosophies we today know as collectivism and individualism. While the nature of collectivism is blindingly obvious to the \[Root.Owner.GetSpeciesNamePlural\], this civilization evidently tore itself apart over the question of which moral stances should be attributed to which ideology.

**Condition** (this text is used if):

- **Hidden:Owner:**
  - Has **Authoritarian** ethic OR Has **Fanatic Authoritarian** ethic OR Has **Gestalt Consciousness** ethic

## Description variant 3 of 3

Science Officer \[Root.GetLeaderName\] reports that the \[From.GetPlanetMoon\] \[From.GetName\] was indeed once home to a somewhat advanced civilization, although one that brought about its own end before escaping \[From.GetPlanetMoon\]bound existence. By analyzing the few fragments that could be recovered from the ancient wireless information depots on the surface, the crew of the \[Root.GetName\] have pieced together the narrative of the civilization's demise.

At some point in the distant past, an ideological schism developed over the definitions of the philosophies we today know as collectivism and individualism. While the nature of individualism is blindingly obvious to the people of the \[Root.Owner.GetName\], this civilization evidently tore itself apart over the question of which moral stances should be attributed to which ideology.

**Condition** (this text is used if):

- **Hidden:Owner:**
  - Has **Egalitarian** ethic OR Has **Fanatic Egalitarian** ethic

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"SA"*

## Options (2)

1. This truly is something awful.
2. Those aren't even real ethics...

## Option 1 of 2: This truly is something awful.

Button text key: `anomaly.3130.a`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 48`
    - `min = 1000`
    - `max = 1000000`

## Option 2 of 2: Those aren't even real ethics...

Button text key: `anomaly.3130.b`

### Effects

- **The owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 48`
    - `min = 1000`
    - `max = 1000000`

## Flags set by this event

`SA`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
