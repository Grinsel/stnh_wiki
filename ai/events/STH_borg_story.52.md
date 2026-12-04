# Construct Assimilation Cube

- **Type:** Event
- **ID:** `STH_borg_story.52`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.52](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.52)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Construct Assimilation Cube (text key `STH_borg_story.52.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_borgTMPEra` ([image](https://www.stnewhorizons.org/pictures/borgTMPEra.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

Resource preallocation for Class 5 tactical asset is complete. Vessel designation: Assimilation Cube 100359. Awaiting final confirmation to execute all pending ship-assembly subcommands.

Upon completion, the asset will proceed via transwarp to the border of \[borg_target_invasion.owner_species.GetName\] space and probe the surrounding spatial grids for defensive weaknesses. Once it has accumulated sufficient data, it will set a direct course for \[borg_planet_target.GetName\], where it will begin assimilating the planet's culture and technology.

## Trigger Conditions

The event can only fire if:

- Country flag *"the_borg_collective"* is set

## Options (3)

1. Commence Construction.
2. Delay Construction and Re-evaluate Targets.
3. Abort operation.

## Option 1 of 3: Commence Construction.

Button text key: `STH_borg_story.52.a`

### Requires

The option can only be picked if:

- **Hidden Trigger:**
  - **Any one of:**
    - Is AI-controlled
    - **All of:**
      - Has Trained Officers: Amount: at least 5000
      - Has Alloys: Amount: at least 5000
      - Has Minerals: Amount: at least 10000
      - Has Influence: Amount: at least 400
      - Has Dilithium: Amount: at least 300

### Effects

- Gain Trained Officers -5000, Alloys -5000, Minerals -10000, Influence -400, Dilithium -300
- Trigger event [STH_borg_story.56](https://www.stnewhorizons.org/ai/events/STH_borg_story.56.md) after 360 days (random delay up to 30 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Triggers events

- [Assimilation Cube Ready](https://www.stnewhorizons.org/ai/events/STH_borg_story.56.md) (`STH_borg_story.56`)

## Option 2 of 3: Delay Construction and Re-evaluate Targets.

Button text key: `STH_borg_story.52.b`

### Effects

- Trigger event [STH_borg_story.52](https://www.stnewhorizons.org/ai/events/STH_borg_story.52.md) after 360 days (random delay up to 30 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [Construct Assimilation Cube](https://www.stnewhorizons.org/ai/events/STH_borg_story.52.md) (`STH_borg_story.52`)

## Option 3 of 3: Abort operation.

Button text key: `STH_borg_story.52.c`

### Effects

- Set country flag *"borg_invasion_cooldown"* (720 days)
- **Target "borg target invasion":**
  - Remove country flag *"recent_borg_target"*

### Flags set

`borg_invasion_cooldown`

## Triggered By (2)

Events that fire this event:

- [`STH_borg_story.51`](https://www.stnewhorizons.org/ai/events/STH_borg_story.51.md) - via its own effects (not a specific option)
- [Construct Assimilation Cube](https://www.stnewhorizons.org/ai/events/STH_borg_story.52.md) (`STH_borg_story.52`) - via option 2 "Delay Construction and Re-evaluate Targets."

## Triggers (2)

Events this event fires:

- [Construct Assimilation Cube](https://www.stnewhorizons.org/ai/events/STH_borg_story.52.md) (`STH_borg_story.52`) - from option 2
- [Assimilation Cube Ready](https://www.stnewhorizons.org/ai/events/STH_borg_story.56.md) (`STH_borg_story.56`) - from option 1

## Event Chain

Part of a chain of 24 events linked by triggering. Chain start: [`STH_borg.1022`](https://www.stnewhorizons.org/ai/events/STH_borg.1022.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_borg.1022`](https://www.stnewhorizons.org/ai/events/STH_borg.1022.md)
- depth 1: [`STH_borg.1023`](https://www.stnewhorizons.org/ai/events/STH_borg.1023.md)
- depth 2: [Assimilation Target Identified](https://www.stnewhorizons.org/ai/events/STH_borg_story.50.md) (`STH_borg_story.50`)
- depth 3: [`STH_borg_story.51`](https://www.stnewhorizons.org/ai/events/STH_borg_story.51.md)
- depth 4: [Construct Assimilation Cube](https://www.stnewhorizons.org/ai/events/STH_borg_story.52.md) (`STH_borg_story.52`) <- **this event**

## Flags set by this event

`borg_invasion_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
