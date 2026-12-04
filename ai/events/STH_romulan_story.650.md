# External threats to the Empire

- **Type:** Event
- **ID:** `STH_romulan_story.650`
- **Listed in:** [Events > STH_romulan_story](https://www.stnewhorizons.org/ai/events/groups/sth-romulan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_romulan_story&selectedEvent=STH_romulan_story.650](https://www.stnewhorizons.org/events.html?namespace=STH_romulan_story&selectedEvent=STH_romulan_story.650)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_romulan_story` (faction: romulan, category: story, 33 events)
- **Title:** External threats to the Empire (text key `STH_romulan_story.650.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_romulanStarfleet` ([image](https://www.stnewhorizons.org/pictures/romulan_starfleet_standoff.webp))
- **Source file:** `STH_romulan_story_events.txt`

## Description

Our spies are reporting that new powers are rising in the Alpha and Beta Quadrants, new species such as the Humans are expanding rapidly and closing in on our borders. The senate is pushing for the military to deliver a clear message to all these races to keep clear of our borders.

To this regard the Imperial Navy has recommended a plan to begin laying cloake mines along key systems as a hidden threat and reminder to stay out of our way.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set
- Has Tng Era Scenario: **no**
- Years passed: more than 6
- Enterprise Era: OR Franklin Era:
- Known empires: more than 2

## Options (2)

1. Begin the plan.
2. This does not serve our interests.

## Option 1 of 2: Begin the plan.

Button text key: `STH_romulan_story.650.a`

### Effects

- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - **Any one of:**
        - Country flag *"united_earth"* is set
        - Country flag *"united_federation_of_planets"* is set
        - Country flag *"klingon_empire"* is set
        - Country flag *"suliban_cabal"* is set
        - Country flag *"morali_states"* is set
        - Country flag *"medusan_corporium"* is set
        - Country flag *"husnock_ascendency"* is set
        - Country flag *"vulcan_high_command"* is set
        - Country flag *"andorian_empire"* is set
        - Country flag *"tellarian_technocracy"* is set
    - **Weights:**
      - `base = 1`
      - **Modifier:**
        - `add = 1000`
        - Is player-controlled
    - Trigger event [STH_romulan_story.651](https://www.stnewhorizons.org/ai/events/STH_romulan_story.651.md) after 90 days (random delay up to 10 days)

### Triggers events

- [Mysterious signal detected](https://www.stnewhorizons.org/ai/events/STH_romulan_story.651.md) (`STH_romulan_story.651`)

## Option 2 of 2: This does not serve our interests.

Button text key: `STH_romulan_story.650.b`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [Mysterious signal detected](https://www.stnewhorizons.org/ai/events/STH_romulan_story.651.md) (`STH_romulan_story.651`) - from option 1

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [External threats to the Empire](https://www.stnewhorizons.org/ai/events/STH_romulan_story.650.md) (`STH_romulan_story.650`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [External threats to the Empire](https://www.stnewhorizons.org/ai/events/STH_romulan_story.650.md) (`STH_romulan_story.650`) <- **this event**
- depth 1: [Mysterious signal detected](https://www.stnewhorizons.org/ai/events/STH_romulan_story.651.md) (`STH_romulan_story.651`)
- depth 2: [Minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.652.md) (`STH_romulan_story.652`)
- depth 3: [Minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.653.md) (`STH_romulan_story.653`)
- depth 4: [Enemy caught in minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.654.md) (`STH_romulan_story.654`)
- depth 4: [Enemy caught in minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.655.md) (`STH_romulan_story.655`)
- depth 4: [Minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.656.md) (`STH_romulan_story.656`)
- depth 5: [Mine diffused!](https://www.stnewhorizons.org/ai/events/STH_romulan_story.657.md) (`STH_romulan_story.657`)
- depth 5: [Mine explodes!](https://www.stnewhorizons.org/ai/events/STH_romulan_story.658.md) (`STH_romulan_story.658`)
- depth 5: [Mine explodes destroying the ship](https://www.stnewhorizons.org/ai/events/STH_romulan_story.659.md) (`STH_romulan_story.659`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
