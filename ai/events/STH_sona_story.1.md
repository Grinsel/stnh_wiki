# STH_sona_story.1

- **Type:** Event
- **ID:** `STH_sona_story.1`
- **Listed in:** [Events > STH_sona_story](https://www.stnewhorizons.org/ai/events/groups/sth-sona-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.1](https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_sona_story` (faction: generic, category: story, 26 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_sona_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Are Story Events Allowed: **yes**
- **Any one of:**
  - **All of:**
    - Has Tng Era Scenario: **no**
    - Years passed: at least 221
  - **All of:**
    - Has Tng Era Scenario: **yes**
    - Years passed: at least 74
- Is Multiplayer: **no**
- Country flag *"sona_command"* is set
- **For any country where:**
  - **None of these:**
    - Is In Federation With: Root
    - Has Defensive Pact: Root
    - Has Overlord: Root
  - **Any Planet Within Border:**
    - **The planet:**
      - Has Carrier Flag: Baku Homeworld

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"sona_command"* is set
  - Trigger event [STH_sona_story.2](https://www.stnewhorizons.org/ai/events/STH_sona_story.2.md) after 100 days (random delay up to 20 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [Fountain of Youth](https://www.stnewhorizons.org/ai/events/STH_sona_story.2.md) (`STH_sona_story.2`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [`STH_sona_story.1`](https://www.stnewhorizons.org/ai/events/STH_sona_story.1.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_sona_story.1`](https://www.stnewhorizons.org/ai/events/STH_sona_story.1.md) <- **this event**
- depth 1: [Fountain of Youth](https://www.stnewhorizons.org/ai/events/STH_sona_story.2.md) (`STH_sona_story.2`)
- depth 2: [Joint Venture within the Briar Patch](https://www.stnewhorizons.org/ai/events/STH_sona_story.3.md) (`STH_sona_story.3`)
- depth 3: [The Ba'ku mission has been approved](https://www.stnewhorizons.org/ai/events/STH_sona_story.4.md) (`STH_sona_story.4`)
- depth 3: [The Ba'ku mission has been rejected](https://www.stnewhorizons.org/ai/events/STH_sona_story.5.md) (`STH_sona_story.5`)
- depth 4: [`STH_sona_story.19`](https://www.stnewhorizons.org/ai/events/STH_sona_story.19.md)
- depth 5: [TIme to get rid of the Baku](https://www.stnewhorizons.org/ai/events/STH_sona_story.16.md) (`STH_sona_story.16`)
- depth 6: [Harvest the Planet](https://www.stnewhorizons.org/ai/events/STH_sona_story.17.md) (`STH_sona_story.17`)
- depth 7: [Metaphasic Collection Begins](https://www.stnewhorizons.org/ai/events/STH_sona_story.18.md) (`STH_sona_story.18`)
- depth 5: [Scientist gone rogue](https://www.stnewhorizons.org/ai/events/STH_sona_story.14.md) (`STH_sona_story.14`)
- depth 6: [Insurrection](https://www.stnewhorizons.org/ai/events/STH_sona_story.13.md) (`STH_sona_story.13`)
- depth 6: [It doesn't have to take centuries to learn](https://www.stnewhorizons.org/ai/events/STH_sona_story.20.md) (`STH_sona_story.20`)
- depth 6: [Betrayal on Ba'ku](https://www.stnewhorizons.org/ai/events/STH_sona_story.15.md) (`STH_sona_story.15`)
- depth 7: [To satisfy the demands of a large one...](https://www.stnewhorizons.org/ai/events/STH_sona_story.21.md) (`STH_sona_story.21`)
- depth 8: [Escape to the mountains](https://www.stnewhorizons.org/ai/events/STH_sona_story.22.md) (`STH_sona_story.22`)
- depth 8: [Definitely feeling aggressive tendencies, sir!](https://www.stnewhorizons.org/ai/events/STH_sona_story.23.md) (`STH_sona_story.23`)
- depth 9: [Baku Village secured](https://www.stnewhorizons.org/ai/events/STH_sona_story.24.md) (`STH_sona_story.24`)
- depth 10: [End the Insurrection](https://www.stnewhorizons.org/ai/events/STH_sona_story.25.md) (`STH_sona_story.25`)
- depth 11: [The universal greeting when you don't like someone](https://www.stnewhorizons.org/ai/events/STH_sona_story.26.md) (`STH_sona_story.26`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
