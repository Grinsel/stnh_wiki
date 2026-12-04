# Shield Technology Breakthrough

- **Type:** Event
- **ID:** `STH_technology.1001`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1001](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** Shield Technology Breakthrough (text key `STH_technology.1001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_technology_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], my name is \[scientist.GetName\], and I've been leading a team researching advanced defensive technologies. I'm pleased to announce that we've made a substantial breakthrough, offering us a number of potential applications to pursue.

Please let us know which of the following avenues you wish us to develop.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Save Physics Scientist: **yes**

## Options (4)

1. Can you provide more information?
2. Covariant Shields
3. Regenerative Shields
4. Ask again in six months.

## Option 1 of 4: Can you provide more information?

Button text key: `STH_technology.1001.q`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Certainly, \[Root.GetRulerTitle\]. As you know, following a breakthrough in deflector shield and force field technology we must make a decision between two technological paths. Covariant Shields: These shields use an array of generators to create an overlay of several shield layers at different frequencies. The result is a shield bubble that is capable of absorbing a lot of damage, but with a reduced regeneration rate. I recommend these shields if you plan to focus mostly on short, decisive engagements. Regenerative Shields: These shields use a large volume of shield capacitors to store and quickly replenish any damaged shield quadrant. However, the focus on capacitors instead of generators does slightly reduce their overall damage blocking capacity. I recommend these shields if you plan to rely on a fleet of larger, slower vessels, which would result in longer military engagements.

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Option 2 of 4: Covariant Shields

Button text key: `STH_technology.1001.a`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Covariant Shielding
    - Message: **no**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 9999`

## Option 3 of 4: Regenerative Shields

Button text key: `STH_technology.1001.b`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Regenerative Shielding
    - Message: **no**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Option 4 of 4: Ask again in six months.

Button text key: `STH_remind_6_months`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_technology.1001](https://www.stnewhorizons.org/ai/events/STH_technology.1001.md) after 180 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Shield Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1001.md) (`STH_technology.1001`)

## Triggered By (2)

Events that fire this event:

- [`STH_technology.9`](https://www.stnewhorizons.org/ai/events/STH_technology.9.md) - via its own effects (not a specific option)
- [Shield Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1001.md) (`STH_technology.1001`) - via option 4 "Ask again in six months."

## Triggers (1)

Events this event fires:

- [Shield Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1001.md) (`STH_technology.1001`) - from option 4

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_technology.9`](https://www.stnewhorizons.org/ai/events/STH_technology.9.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_technology.9`](https://www.stnewhorizons.org/ai/events/STH_technology.9.md)
- depth 1: [Shield Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1001.md) (`STH_technology.1001`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
