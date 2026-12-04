# Colonisation Technology Breakthrough

- **Type:** Event
- **ID:** `STH_technology.1010`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1010](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1010)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** Colonisation Technology Breakthrough (text key `STH_technology.1010.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_technology_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], my name is \[scientist.GetName\] and I've been leading a team researching advanced studies into colonial development. I'm pleased to announce that we've made a substantial breakthrough, offering us a number of potential applications to pursue.

Please let us know which of the following avenues you wish us to develop.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Save Society Scientist: **yes**

## Options (4)

1. Can you provide more information?
2. Civilian Entrepreneurs
3. Frontier Collectives
4. Ask again in six months.

## Option 1 of 4: Can you provide more information?

Button text key: `STH_technology.1000.q`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Certainly, \[Root.GetRulerTitle\]. As you know, as we step out into the stars and expand our empire, we must make a decision on the kind of culture we wish to make - and we face two wildly conflicting ideologies, each offering their own path of technological evolution. Civilian Entrepreneurs: This is but the very first step in a path that embraces the fringes of our society - the adventurers, dreamers and settlers. They have always been the first to explore and set forth. Choosing this path would make rapid colonization considerably cheaper and easier, but at the expense of potentially losing control of our own people. This option can't be chosen by authoritarian empires. Frontier Collectives: This specialisations focus on controlled and directed colonization. It allows for faster growth rates and colonization speeds, facilitates resettlement and faster building speeds. This option can't be selected by egalitarian empires.

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Option 2 of 4: Civilian Entrepreneurs

Button text key: `STH_technology.1010.a`

### Requires

The option can only be picked if:

- Non-Authoritarian Empires This option is only available to empires which do not hold authoritarian ethics.
- **None of these:**
  - Has **Authoritarian** ethic
  - Has **Fanatic Authoritarian** ethic

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Stasis Pods
    - Message: **no**

## Option 3 of 4: Frontier Collectives

Button text key: `STH_technology.1010.b`

### Requires

The option can only be picked if:

- Non-Egalitarian Empires This option is only available to empires which do not hold egalitarian ethics.
- **None of these:**
  - Has **Egalitarian** ethic
  - Has **Fanatic Egalitarian** ethic

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Pioneering Initiative
    - Message: **no**

## Option 4 of 4: Ask again in six months.

Button text key: `STH_remind_6_months`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_technology.1010](https://www.stnewhorizons.org/ai/events/STH_technology.1010.md) after 180 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Colonisation Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1010.md) (`STH_technology.1010`)

## Triggered By (1)

Events that fire this event:

- [Colonisation Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1010.md) (`STH_technology.1010`) - via option 4 "Ask again in six months."

## Triggers (1)

Events this event fires:

- [Colonisation Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1010.md) (`STH_technology.1010`) - from option 4

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
