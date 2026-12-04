# The colAndor Scrolls

- **Type:** Event
- **ID:** `STH_tellarite_story.1`
- **Listed in:** [Events > STH_tellarite_story](https://www.stnewhorizons.org/ai/events/groups/sth-tellarite-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tellarite_story&selectedEvent=STH_tellarite_story.1](https://www.stnewhorizons.org/events.html?namespace=STH_tellarite_story&selectedEvent=STH_tellarite_story.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tellarite_story` (faction: generic, category: story, 26 events)
- **Title:** The colAndor Scrolls (text key `STH_tellarite_story.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationTellar` ([image](https://www.stnewhorizons.org/pictures/federationTellar.webp))
- **Source file:** `STH_tellarite_story_events.txt`

## Description

Public pressure has been rising across the \[Root.GetName\] to recover the colAndor Scrolls from the \[tellariteCountry.GetName\].

Presented to the \[tellariteCountry.GetSpeciesName\] \[tellariteCountry.GetRulerTitle\] shortly after first contact, the \[tellariteCountry.GetSpeciesName\] government have since claimed the temporary nature of the arrangement was never agreed.

The scrolls have enormous cultural value as the earliest known documentation of modern \[From.GetSpeciesName\] political theory. Their presence on \[tellariteCountry.Capital.GetName\] is proving intolerable to many.

## Trigger Conditions

The event can only fire if:

- Country flag *"andorian_empire"* is set
- **Not:** Country flag *"colAndorScrollsConcern"* is set
- Years passed: more than 2
- **For any relation where:**
  - Country flag *"colAndorScrollsStolen"* is set
  - Country flag *"tellarian_technocracy"* is set
- **None of the following:**
  - **For any country where:**
    - **For any subject where:**
      - Country flag *"andorian_empire"* is set
    - **For any subject where:**
      - Country flag *"tellarian_technocracy"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"colAndorScrollsConcern"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"colAndorScrollsStolen"* is set
    - Country flag *"tellarian_technocracy"* is set
  - Remember this as target *"tellariteCountry"*

## Options (2)

1. Press the issue.
2. The past is the past.

## Option 1 of 2: Press the issue.

Button text key: `STH_tellarite_story.1.a`

### Effects

- ***Behind the scenes:***
  - **Target "tellariteCountry":**
    - Trigger event [STH_tellarite_story.2](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.2.md) after 7 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.2.md) (`STH_tellarite_story.2`)

## Option 2 of 2: The past is the past.

Button text key: `STH_tellarite_story.1.b`

### Effects

- ***Behind the scenes:***
  - **Target "tellariteCountry":**
    - Trigger event [STH_tellarite_story.3](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.3.md) after 7 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

### Triggers events

- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.3.md) (`STH_tellarite_story.3`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggers (2)

Events this event fires:

- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.2.md) (`STH_tellarite_story.2`) - from option 1
- [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.3.md) (`STH_tellarite_story.3`) - from option 2

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.1.md) (`STH_tellarite_story.1`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.1.md) (`STH_tellarite_story.1`) <- **this event**
- depth 1: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.2.md) (`STH_tellarite_story.2`)
- depth 1: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.3.md) (`STH_tellarite_story.3`)
- depth 2: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.25.md) (`STH_tellarite_story.25`)
- depth 2: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.26.md) (`STH_tellarite_story.26`)
- depth 2: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.27.md) (`STH_tellarite_story.27`)
- depth 2: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.28.md) (`STH_tellarite_story.28`)
- depth 2: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.30.md) (`STH_tellarite_story.30`)
- depth 2: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.4.md) (`STH_tellarite_story.4`)
- depth 3: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.10.md) (`STH_tellarite_story.10`)
- depth 4: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.11.md) (`STH_tellarite_story.11`)
- depth 4: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.15.md) (`STH_tellarite_story.15`)
- depth 3: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.12.md) (`STH_tellarite_story.12`)
- depth 5: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.13.md) (`STH_tellarite_story.13`)
- depth 5: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.5.md) (`STH_tellarite_story.5`)
- depth 5: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.16.md) (`STH_tellarite_story.16`)
- depth 5: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.17.md) (`STH_tellarite_story.17`)
- depth 5: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.19.md) (`STH_tellarite_story.19`)
- depth 5: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.23.md) (`STH_tellarite_story.23`)
- depth 5: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.7.md) (`STH_tellarite_story.7`)
- depth 4: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.14.md) (`STH_tellarite_story.14`)
- depth 4: [The colAndor Scrolls](https://www.stnewhorizons.org/ai/events/STH_tellarite_story.6.md) (`STH_tellarite_story.6`)

## Flags set by this event

`colAndorScrollsConcern`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
