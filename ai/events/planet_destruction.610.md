# \[outraged_FE.GetName\]

- **Type:** Event
- **ID:** `planet_destruction.610`
- **Listed in:** [Events > planet_destruction](https://www.stnewhorizons.org/ai/events/groups/planet-destruction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=planet_destruction&selectedEvent=planet_destruction.610](https://www.stnewhorizons.org/events.html?namespace=planet_destruction&selectedEvent=planet_destruction.610)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `planet_destruction` (faction: generic, category: colony, 2 events)
- **Title:** \[outraged_FE.GetName\] (text key `planet_destruction.610.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `event_target:outraged_FE.capital_scope`
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `planet_destruction_events.txt`

## Description

\[From.GetName\] was a holy world.

You do not know the true extent of your sin.

Not yet.

## Options (12)

1. We shall demonstrate our righteousness.
2. It was just a planetary body.
3. It was tactical, not personal.
4. A precautionary measure.
5. That was yours? Well, not anymore.
6. Evening the playing field.
7. We still love you!
8. Nothing you hold sacred shall remain.
9. What is but a single world?
10. HAK HAK HAK!
11. Erased, like so much junk data.
12. Old heresies will do naught but burn.

## Option 1 of 12: We shall demonstrate our righteousness.

Button text key: `planet_destruction.610.spiri`

### Shows if

The option is only shown if:

- Is Spiritualist

## Option 2 of 12: It was just a planetary body.

Button text key: `planet_destruction.610.mater`

### Shows if

The option is only shown if:

- Is Materialist

## Option 3 of 12: It was tactical, not personal.

Button text key: `planet_destruction.610.milit`

### Shows if

The option is only shown if:

- Is Militarist

## Option 4 of 12: A precautionary measure.

Button text key: `planet_destruction.610.pacif`

### Shows if

The option is only shown if:

- Is Pacifist

## Option 5 of 12: That was yours? Well, not anymore.

Button text key: `planet_destruction.610.autho`

### Shows if

The option is only shown if:

- Has **Authoritarian** ethic OR Has **Fanatic Authoritarian** ethic

## Option 6 of 12: Evening the playing field.

Button text key: `planet_destruction.610.egali`

### Shows if

The option is only shown if:

- Is Egalitarian

## Option 7 of 12: We still love you!

Button text key: `planet_destruction.610.phile`

### Shows if

The option is only shown if:

- Is Xenophile

## Option 8 of 12: Nothing you hold sacred shall remain.

Button text key: `planet_destruction.610.phobe`

### Shows if

The option is only shown if:

- Is Xenophobe

## Option 9 of 12: What is but a single world?

Button text key: `planet_destruction.610.gesta`

### Shows if

The option is only shown if:

- Has **Gestalt Consciousness** ethic

## Option 10 of 12: HAK HAK HAK!

Button text key: `planet_destruction.610.devou`

### Shows if

The option is only shown if:

- Has valid civic: **Devouring Swarm**

## Option 11 of 12: Erased, like so much junk data.

Button text key: `planet_destruction.610.termi`

### Shows if

The option is only shown if:

- Has valid civic: **Determined Exterminator**

## Option 12 of 12: Old heresies will do naught but burn.

Button text key: `planet_destruction.610.purif`

### Shows if

The option is only shown if:

- Has valid civic: **Fanatic Purifiers**

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **Target "outraged FE":**
    - Set country flag *"holy_world_killed"*
    - Trigger event [fallen_empires_awakening.1](https://www.stnewhorizons.org/ai/events/fallen_empires_awakening.1.md)

## Triggers (1)

Events this event fires:

- [`fallen_empires_awakening.1`](https://www.stnewhorizons.org/ai/events/fallen_empires_awakening.1.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [`fallen_empires_awakening.1`](https://www.stnewhorizons.org/ai/events/fallen_empires_awakening.1.md)
- depth 3: [\[outraged_FE.GetName\]](https://www.stnewhorizons.org/ai/events/planet_destruction.610.md) (`planet_destruction.610`) <- **this event**

## Flags set by this event

`holy_world_killed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
