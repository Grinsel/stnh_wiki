# Khitomer defended

- **Type:** Event
- **ID:** `STH_klingon_story.2015`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2015](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2015)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Khitomer defended (text key `STH_klingon_story.2015.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_khitomer1` ([image](https://www.stnewhorizons.org/pictures/KhitomerPlanet.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Chancellor \[Root.GetRulerName\] the honourless petaQ Tal Shiar forces have been defeated with the assistance of our allies \[rescueCountry.GetName\]. The damage done to the colony is still substantial and reports from the surface indicate there are still warriors and civilians in dire need of assistance in the major settlements. The old adage that Klingons make fine warriors, but lousy doctors rings very true right now. Should we invite our allies to the surface to aid us?

## Description variant 2 of 2

Chancellor \[Root.GetRulerName\] our brave Klingon warriors have won the day, all Tal Shiar forces have been wiped out without the help of our cowardly neighbours. Despite their lack of desire for battle we could still use their assistance saving lives on the planet's surface, should we seek further help?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"khitomer_attack_rescuer"* is set
  - Remember this globally as target *"rescueCountry"*

## Options (2)

1. Allow Aid.
2. Refuse.

## Option 1 of 2: Allow Aid.

Button text key: `STH_klingon_story.2015.a`

### Effects

- **Every Relation:**
  - **Where:**
    - **None of these:**
      - Is the same as Target "rescueCountry"
      - Is the same as The root scope
    - Has communications with The root scope
    - Has communications with Target "rescueCountry"
  - **Target "rescueCountry":**
    - Trigger event [STH_klingon_story.2016](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2016.md) after 2 days (random delay up to 3 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- **More likely (x100)** if Global flag *"khitomer_crisis_fleet_defend_colony"* is set

### Triggers events

- [Khitomer defended](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2016.md) (`STH_klingon_story.2016`)

## Option 2 of 2: Refuse.

Button text key: `STH_klingon_story.2015.b`

### Effects

- **Every Relation:**
  - **Where:**
    - **None of these:**
      - Is the same as Target "rescueCountry"
      - Is the same as The root scope
    - Has communications with The root scope
    - Has communications with Target "rescueCountry"
  - **Target "rescueCountry":**
    - Trigger event [STH_klingon_story.2017](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2017.md) after 2 days (random delay up to 3 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- **More likely (x40)** if Global flag *"khitomer_crisis_fleet_klingon_victory"* is set

### Triggers events

- [Khitomer defended](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2017.md) (`STH_klingon_story.2017`)

## Triggered By (1)

Events that fire this event:

- [`STH_klingon_story.2010`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2010.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Khitomer defended](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2016.md) (`STH_klingon_story.2016`) - from option 1
- [Khitomer defended](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2017.md) (`STH_klingon_story.2017`) - from option 2

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_klingon_story.2010`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2010.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_story.2010`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2010.md)
- depth 1: [Khitomer defended](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2015.md) (`STH_klingon_story.2015`) <- **this event**
- depth 2: [Khitomer defended](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2016.md) (`STH_klingon_story.2016`)
- depth 2: [Khitomer defended](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2017.md) (`STH_klingon_story.2017`)
- depth 3: [Send a team to Khitomer](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2018.md) (`STH_klingon_story.2018`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
