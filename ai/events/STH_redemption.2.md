# Message from the Tal Shiar

- **Type:** Event
- **ID:** `STH_redemption.2`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.2](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** Message from the Tal Shiar (text key `STH_redemption.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_redemption_events.txt`

## Description

Greetings Praetor, I bring you a grave warning from the Tal Shiar.. we have been working with one of your up-and-coming Imperial Commanders who is requesting an audience with the council to discuss a matter which could impact the very security of the Empire.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Has Total Skill: more than 1
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 10000`
      - Has trait **Tal Shiar Operative**
    - **Modifier:**
      - `factor = 100`
      - Has trait **Candidate to join the Zhat Vash**
    - **Modifier:**
      - `factor = 1000`
      - Has trait **Zhat Vash Operative**
  - Remember this globally as target *"talshiarcontact"*

## Options (2)

1. Agree to the meeting.
2. We have no time for this.

## Option 1 of 2: Agree to the meeting.

Button text key: `STH_redemption.2.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_redemption.3](https://www.stnewhorizons.org/ai/events/STH_redemption.3.md) after 10 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 50`
- **+10000 priority**

### Triggers events

- [A meeting with Sela](https://www.stnewhorizons.org/ai/events/STH_redemption.3.md) (`STH_redemption.3`)

## Option 2 of 2: We have no time for this.

Button text key: `STH_redemption.2.b`

### Effects

- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Is player-controlled
    - Set country flag *"redemption_story_arc_romulans_rejected"*

### Flags set

`redemption_story_arc_romulans_rejected`

## Triggered By (1)

Events that fire this event:

- [`STH_redemption.1`](https://www.stnewhorizons.org/ai/events/STH_redemption.1.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [A meeting with Sela](https://www.stnewhorizons.org/ai/events/STH_redemption.3.md) (`STH_redemption.3`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [`STH_redemption.1`](https://www.stnewhorizons.org/ai/events/STH_redemption.1.md)
- depth 5: [Message from the Tal Shiar](https://www.stnewhorizons.org/ai/events/STH_redemption.2.md) (`STH_redemption.2`) <- **this event**

## Flags set by this event

`redemption_story_arc_romulans_rejected`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
