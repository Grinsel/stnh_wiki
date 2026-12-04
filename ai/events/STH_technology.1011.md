# Materials Technology Breakthrough

- **Type:** Event
- **ID:** `STH_technology.1011`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1011](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1011)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** Materials Technology Breakthrough (text key `STH_technology.1011.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_technology_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], my name is \[scientist.GetName\] and I've been leading a team researching advanced materials technologies. I'm pleased to announce that we've made a substantial breakthrough, offering us a number of potential applications to pursue.

Please let us know which of the following avenues you wish us to develop.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Save Engineering Scientist: **yes**

## Options (6)

1. Can you provide more information?
2. Light Hull Construction
3. Armoured Hull Construction
4. Reinforced Hull Construction
5. Modular Hull Construction
6. Ask again in six months.

## Option 1 of 6: Can you provide more information?

Button text key: `STH_technology.1000.q`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Certainly, \[Root.GetRulerTitle\]. As you know, recently we have seen several breakthroughs in material manufacturing, as well as ship construction and design. We now must make a decision between 4 technological paths. Light Hull Construction: By selecting this specialisation, we order our scientists to focus their energies to develop materials that are progressively lighter, yet still retain their durability. This will also open up a path of research that deals with making materials harder to detect on sensors. The result are ships that are capable of evading enemy fire with much greater ease. I recommend selecting this option if you want to focus on a fleet of small, fast and nimble ships to maximize this path's benefit. Armoured Hull Construction: By selecting this path, we direct our scientists to develop hulls consisting of multiple layers of extremely durable alloys. Eventually, this path also leads to breakthroughs in the development of advanced armour plating techniques and materials. I recommend this option if you want to focus on fleets of large, heavily armoured vessels. Reinforced Hull Construction: By selecting this path, we direct our scientists to focus development on the sturdiest materials possible for hull construction, as well as advanced techniques for internal structural reinforcement of the entire vessel. I recommend this option if you want to focus on fleets of large, sturdy vessels with increased hull values. Modular Hull Construction: By selecting this path we direct our scientists to create a modular hull design where sections can be easily replaced to suit the vessels current mission. Whilst not as strong as other designs, it is the most cost effective way to design a vessel. I recommend this option if you want to focus on fleets of cheaper, more easily replaceable vessels.

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Option 2 of 6: Light Hull Construction

Button text key: `STH_technology.1011.a`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Light Hull Construction
    - Message: **no**

## Option 3 of 6: Armoured Hull Construction

Button text key: `STH_technology.1011.b`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Armored Hull Construction
    - Message: **no**

## Option 4 of 6: Reinforced Hull Construction

Button text key: `STH_technology.1011.c`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Reinforced Hull Construction
    - Message: **no**

## Option 5 of 6: Modular Hull Construction

Button text key: `STH_technology.1011.d`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Modular Hull Construction
    - Message: **no**

## Option 6 of 6: Ask again in six months.

Button text key: `STH_remind_6_months`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_technology.1011](https://www.stnewhorizons.org/ai/events/STH_technology.1011.md) after 180 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Materials Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1011.md) (`STH_technology.1011`)

## Triggered By (2)

Events that fire this event:

- [`STH_technology.10`](https://www.stnewhorizons.org/ai/events/STH_technology.10.md) - via its own effects (not a specific option)
- [Materials Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1011.md) (`STH_technology.1011`) - via option 6 "Ask again in six months."

## Triggers (1)

Events this event fires:

- [Materials Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1011.md) (`STH_technology.1011`) - from option 6

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_technology.10`](https://www.stnewhorizons.org/ai/events/STH_technology.10.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_technology.10`](https://www.stnewhorizons.org/ai/events/STH_technology.10.md)
- depth 1: [Materials Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1011.md) (`STH_technology.1011`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
