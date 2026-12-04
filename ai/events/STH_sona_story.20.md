# It doesn't have to take centuries to learn

- **Type:** Event
- **ID:** `STH_sona_story.20`
- **Listed in:** [Events > STH_sona_story](https://www.stnewhorizons.org/ai/events/groups/sth-sona-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.20](https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.20)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_sona_story` (faction: generic, category: story, 26 events)
- **Title:** It doesn't have to take centuries to learn (text key `STH_sona_story.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_baku_planet` ([image](https://www.stnewhorizons.org/pictures/baku_planet.webp))
- **Source file:** `STH_sona_story_events.txt`

## Description

On arriving in the Briar Patch it is soon clear that everything is not as it was reported. The scientists appear to be no more held hostage than unwelcome guests sitting comfortably around tables at the centre of the village. The Ba'ku very quickly explain that they have no intention of harming or keeping anyone on the planet any longer than they wish.

The update from \[insurrection_leader1.GetName\] is less positive, they quickly explain that Son'a, backed by our own government intend to relocate the peaceful Ba'ku from their homes. Despite the Ba'ku freely admitting they are not indigenous to the planet and actually being a warp-capable people they have no desire to live anywhere else but in the homes they have made for themselves.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **The owner:**
    - Is AI-controlled
- **Then do:**
  - **The fleet:**
    - Set Location: Event Target:Baku Planet
- Set ship flag *"insurrection_ship"*
- **The fleet:**
  - **The leader:**
    - Set leader flag *"insurrection_leader2"*
    - Remember this globally as target *"insurrection_leader2"*

## Options (2)

1. The Ba'ku must be protected.
2. The Ba'ku must go.

## Option 1 of 2: The Ba'ku must be protected.

Button text key: `STH_sona_story.20.a`

### Effects

- **The fleet:**
  - **The leader:**
    - +230 Add Experience
- Trigger event [STH_sona_story.21](https://www.stnewhorizons.org/ai/events/STH_sona_story.21.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Triggers events

- [To satisfy the demands of a large one...](https://www.stnewhorizons.org/ai/events/STH_sona_story.21.md) (`STH_sona_story.21`)

## Option 2 of 2: The Ba'ku must go.

Button text key: `STH_sona_story.20.b`

### Effects

- **The fleet:**
  - **The leader:**
    - +50 Add Experience
- **The owner:**
  - **Pick a random owned fleet:**
    - **Where:**
      - Fleet flag *"insurrection_fleet"* is set
    - Set Event Locked: **no**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"sona_command"* is set
    - Trigger event [STH_sona_story.16](https://www.stnewhorizons.org/ai/events/STH_sona_story.16.md) after 4 days

### Triggers events

- [TIme to get rid of the Baku](https://www.stnewhorizons.org/ai/events/STH_sona_story.16.md) (`STH_sona_story.16`)

## Triggers (2)

Events this event fires:

- [TIme to get rid of the Baku](https://www.stnewhorizons.org/ai/events/STH_sona_story.16.md) (`STH_sona_story.16`) - from option 2
- [To satisfy the demands of a large one...](https://www.stnewhorizons.org/ai/events/STH_sona_story.21.md) (`STH_sona_story.21`) - from option 1

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [`STH_sona_story.1`](https://www.stnewhorizons.org/ai/events/STH_sona_story.1.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_sona_story.1`](https://www.stnewhorizons.org/ai/events/STH_sona_story.1.md)
- depth 1: [Fountain of Youth](https://www.stnewhorizons.org/ai/events/STH_sona_story.2.md) (`STH_sona_story.2`)
- depth 2: [Joint Venture within the Briar Patch](https://www.stnewhorizons.org/ai/events/STH_sona_story.3.md) (`STH_sona_story.3`)
- depth 3: [The Ba'ku mission has been approved](https://www.stnewhorizons.org/ai/events/STH_sona_story.4.md) (`STH_sona_story.4`)
- depth 4: [`STH_sona_story.19`](https://www.stnewhorizons.org/ai/events/STH_sona_story.19.md)
- depth 5: [TIme to get rid of the Baku](https://www.stnewhorizons.org/ai/events/STH_sona_story.16.md) (`STH_sona_story.16`)
- depth 6: [It doesn't have to take centuries to learn](https://www.stnewhorizons.org/ai/events/STH_sona_story.20.md) (`STH_sona_story.20`) <- **this event**

## Flags set by this event

`insurrection_leader2`, `insurrection_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
