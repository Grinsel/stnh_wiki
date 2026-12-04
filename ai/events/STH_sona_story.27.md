# We're getting too old for this!

- **Type:** Event
- **ID:** `STH_sona_story.27`
- **Listed in:** [Events > STH_sona_story](https://www.stnewhorizons.org/ai/events/groups/sth-sona-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.27](https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.27)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_sona_story` (faction: generic, category: story, 26 events)
- **Title:** We're getting too old for this! (text key `STH_sona_story.27.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_sona_story_events.txt`

## Description

As the last of the Ru'afo's ships explode, the remaining Son'a forces quickly request a cease-fire! The threat to the Ba'ku is finally at an end.

We must ensure that the mistakes made here can never be repeated and that these peaceful people are kept safe.

## Trigger Conditions

The event can only fire if:

- **Not:** Global flag *"insurrection_battle_finished"* is set
- Global flag *"insurrection_battle_started"* is set
- FROM exists
- **FROM:**
  - Country flag *"ruafo_war_country"* is set
- **FromFromFrom:**
  - Fleet flag *"ruafo_war_country_fleet_1"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"insurrection_battle_finished"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"ruafo_war_country"* is set
  - Destroy country: yes

## Options (3)

1. Leave the Ba'ku to their lives.
2. Offer them protectorate status.
3. Ask them to join the Federation.

## Option 1 of 3: Leave the Ba'ku to their lives.

Button text key: `STH_sona_story.27.a`

### Effects

- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"insurrection_fleet1"* is set
  - Set Event Locked: **no**

## Option 2 of 3: Offer them protectorate status.

Button text key: `STH_sona_story.27.b`

### Requires

The option can only be picked if:

- Has Influence: Amount: more than 50
- Has Unity: Amount: more than 100

### Effects

- Gain Influence -50, Unity -100
- ***Behind the scenes:***
  - Uplift Baku: **yes**
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"insurrection_fleet1"* is set
  - Set Event Locked: **no**

## Option 3 of 3: Ask them to join the Federation.

Button text key: `STH_sona_story.27.c`

### Requires

The option can only be picked if:

- Has Influence: Amount: more than 150
- Has Unity: Amount: more than 200

### Shows if

The option is only shown if:

- Country flag *"united_federation_of_planets"* is set

### Effects

- Gain Influence -150, Unity -200
- ***Behind the scenes:***
  - Uplift Baku Ufp: **yes**

## After Effects

Executed after the player has picked an option (whichever it is):

- **Pick a random country:**
  - **Where:**
    - Country flag *"sona_command"* is set
  - Trigger event [STH_sona_story.28](https://www.stnewhorizons.org/ai/events/STH_sona_story.28.md) after 3 days
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"insurrection_fleet1"* is set
  - Set Event Locked: **no**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (1)

Events this event fires:

- [Our forces were defeated](https://www.stnewhorizons.org/ai/events/STH_sona_story.28.md) (`STH_sona_story.28`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [We're getting too old for this!](https://www.stnewhorizons.org/ai/events/STH_sona_story.27.md) (`STH_sona_story.27`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [We're getting too old for this!](https://www.stnewhorizons.org/ai/events/STH_sona_story.27.md) (`STH_sona_story.27`) <- **this event**
- depth 1: [Our forces were defeated](https://www.stnewhorizons.org/ai/events/STH_sona_story.28.md) (`STH_sona_story.28`)
- depth 2: [The Son'a wish to negotiate a cease-fire](https://www.stnewhorizons.org/ai/events/STH_sona_story.29.md) (`STH_sona_story.29`)
- depth 2: [Message from Son'a Prime](https://www.stnewhorizons.org/ai/events/STH_sona_story.30.md) (`STH_sona_story.30`)

## Flags set by this event

`insurrection_battle_finished`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
