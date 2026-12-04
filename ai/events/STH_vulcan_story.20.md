# Shadows of P'Jem

- **Type:** Event
- **ID:** `STH_vulcan_story.20`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.20](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.20)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** Shadows of P'Jem (text key `STH_vulcan_story.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationAndor` ([image](https://www.stnewhorizons.org/pictures/federationAndor.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description

\[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] has completed \[Root.Leader.GetHerHis\] work to assemble a strike team to head deep into \[vulcanCountry.GetName\] space and expose the stealth listening post on \[vulcanCountry.GetSpeciesName\] holy world of \[pjem_planet.GetName\].

The mission is expected to take a long time to complete, as the team must use civilian transport for much of the journey.

## Trigger Conditions

The event can only fire if:

- **None of the following:**
  - **For any country where:**
    - **For any subject where:**
      - Country flag *"andorian_empire"* is set
    - **For any subject where:**
      - Country flag *"vulcan_high_command"* is set
- **For any country where:**
  - Country flag *"vulcan_high_command"* is set
  - **For any owned planet where:**
    - Has Carrier Flag: Pjem Planet

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"vulcan_high_command"* is set
  - Remember this as target *"vulcanCountry"*
  - **Pick a random owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Pjem Planet
    - Remember this as target *"pjem_planet"*
  - **Random Relation:**
    - **Where:**
      - Country flag *"united_earth"* is set
    - Remember this as target *"earthCountry"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_vulcan_story.20.a`

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - Target "earthCountry" exists
  - **Then do:**
    - **Target "earthCountry":**
      - Trigger event [STH_vulcan_story.30](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.30.md) after 7 days
  - **The owner:**
    - Trigger event [STH_vulcan_story.50](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.50.md) after 720 days (random delay up to 30 days)

### Triggers events

- [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.30.md) (`STH_vulcan_story.30`)
- [`STH_vulcan_story.50`](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.50.md)

## Triggered By (1)

Events that fire this event:

- [Shadows of P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.11.md) (`STH_vulcan_story.11`) - via option 2 "Understood."

## Triggers (2)

Events this event fires:

- [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.30.md) (`STH_vulcan_story.30`) - from option 1
- [`STH_vulcan_story.50`](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.50.md) - from option 1

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Rumours from \[FromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.10.md) (`STH_vulcan_story.10`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Rumours from \[FromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.10.md) (`STH_vulcan_story.10`)
- depth 1: [Shadows of P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.11.md) (`STH_vulcan_story.11`)
- depth 2: [Shadows of P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.20.md) (`STH_vulcan_story.20`) <- **this event**
- depth 3: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.30.md) (`STH_vulcan_story.30`)
- depth 3: [`STH_vulcan_story.50`](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.50.md)
- depth 4: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.51.md) (`STH_vulcan_story.51`)
- depth 5: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.52.md) (`STH_vulcan_story.52`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
