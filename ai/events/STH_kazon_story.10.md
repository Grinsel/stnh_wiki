# Kazon Freedom

- **Type:** Event
- **ID:** `STH_kazon_story.10`
- **Listed in:** [Events > STH_kazon_story](https://www.stnewhorizons.org/ai/events/groups/sth-kazon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_kazon_story&selectedEvent=STH_kazon_story.10](https://www.stnewhorizons.org/events.html?namespace=STH_kazon_story&selectedEvent=STH_kazon_story.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_kazon_story` (faction: kazon, category: story, 6 events)
- **Title:** Kazon Freedom (text key `STH_kazon_story.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_kazonCruiser` ([image](https://www.stnewhorizons.org/pictures/kazonCruiser.webp))
- **Source file:** `STH_kazon_story_events.txt`

## Description

Too long have the Kazon rotted away under the mastership of the Trabe, they steal what is ours and force us to work the jobs they are too weak to master.

The great Sects have finally become united in a desire to see a free Kazon race, one which the galaxy should fear.

## Trigger Conditions

The event can only fire if:

- Years passed: at least 20
- Country flag *"kazon_sects"* is set
- Is a subject/vassal
- **The overlord:**
  - Country flag *"trabe_alliance"* is set
- **None of these:**
  - Country flag *"kazon_freedom_underway"* is set
  - Country flag *"kazon_freedom_rejected"* is set
  - Country flag *"kazon_freedom_cooldown"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The overlord:**
  - Remember this as target *"trabe_alliance"*
- **Add Casus Belli:**
  - Type: Cb Subject
  - Who: Event Target:Trabe Alliance
  - `days = 3600`

## Options (3)

1. Time for war.
2. Now is not the time.
3. We are not strong enough for freedom.

## Option 1 of 3: Time for war.

Button text key: `STH_kazon_story.10.a`

### Effects

- Set country flag *"kazon_freedom_underway"*
- **Declare War:**
  - **Target:** event_target:trabe_alliance
  - Name: Kazon War Of Independence
  - Attacker War Goal: Wg Independence
- **Pick a random country:**
  - **Where:**
    - Country flag *"trabe_alliance"* is set
  - Trigger event [STH_kazon_story.12](https://www.stnewhorizons.org/ai/events/STH_kazon_story.12.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`
- **Blocked** if Is at war
- **More likely (x25)** if
  - Years passed: at least 150
  - Global flag *"galactic_war_YES"* is set
- **More likely (x20)** if
  - Relative power: \[{"who":"event_target:trabe_alliance"},{"category":"fleet"},{"value":{"\>":"equivalent"}}\]

### Triggers events

- [Kazon Freedom](https://www.stnewhorizons.org/ai/events/STH_kazon_story.12.md) (`STH_kazon_story.12`)

### Flags set

`kazon_freedom_underway`

## Option 2 of 3: Now is not the time.

Button text key: `STH_kazon_story.10.b`

### Effects

- Trigger event [STH_kazon_story.10](https://www.stnewhorizons.org/ai/events/STH_kazon_story.10.md) after 3600 days
- Set country flag *"kazon_freedom_cooldown"* (3590 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 95`

### Triggers events

- [Kazon Freedom](https://www.stnewhorizons.org/ai/events/STH_kazon_story.10.md) (`STH_kazon_story.10`)

### Flags set

`kazon_freedom_cooldown`

## Option 3 of 3: We are not strong enough for freedom.

Button text key: `STH_kazon_story.10.c`

### Effects

- Set country flag *"kazon_freedom_rejected"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Flags set

`kazon_freedom_rejected`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggered By (1)

Events that fire this event:

- [Kazon Freedom](https://www.stnewhorizons.org/ai/events/STH_kazon_story.10.md) (`STH_kazon_story.10`) - via option 2 "Now is not the time."

## Triggers (2)

Events this event fires:

- [Kazon Freedom](https://www.stnewhorizons.org/ai/events/STH_kazon_story.10.md) (`STH_kazon_story.10`) - from option 2
- [Kazon Freedom](https://www.stnewhorizons.org/ai/events/STH_kazon_story.12.md) (`STH_kazon_story.12`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Kazon Freedom](https://www.stnewhorizons.org/ai/events/STH_kazon_story.10.md) (`STH_kazon_story.10`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Kazon Freedom](https://www.stnewhorizons.org/ai/events/STH_kazon_story.10.md) (`STH_kazon_story.10`) <- **this event**
- depth 1: [Kazon Freedom](https://www.stnewhorizons.org/ai/events/STH_kazon_story.12.md) (`STH_kazon_story.12`)

## Flags set by this event

`kazon_freedom_cooldown`, `kazon_freedom_rejected`, `kazon_freedom_underway`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
