# Freedom for Cardassia

- **Type:** Event
- **ID:** `STH_dominion_story.350`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.350](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.350)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Freedom for Cardassia (text key `STH_dominion_story.350.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_cardassiaDominion2` ([image](https://www.stnewhorizons.org/pictures/cardassiaDominion2.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

With the clear favouritism being shown to \[cardassia_jealous.GetName\] over ourselves many within the Cardassian military are starting to chafe at life under the Dominion thumb.

Our leaders resent the feeling of being second class citizens on our own planets and the promises presented by the Founders have yet to materialise. Is it time to rid ourselves of these overlords.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"cardassian_freedom_started"* is set
  - Country flag *"cardassian_freedom_started_cooldown"* is set
- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 220
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 70
- Is Dominion Member: **yes**
- Country flag *"cardassian_union"* is set
- **For any country where:**
  - Country flag *"breen_confederacy"* is set OR Country flag *"nyberrite_alliance"* is set OR Country flag *"alpha_beta_empire"* is set
  - Is Dominion Member: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"alpha_beta_empire"* is set
    - Is Dominion Member: **yes**
  - Remember this as target *"cardassia_jealous"*
  - Set country flag *"cardassia_jealous"*

## Options (2)

1. Time for a free Cardassia.
2. Remain under the Dominion.

## Option 1 of 2: Time for a free Cardassia.

Button text key: `STH_dominion_story.350.a`

### Effects

- Set country flag *"cardassian_freedom_started"*
- **Add Casus Belli:**
  - Type: Cb Subject
  - Who: Event Target:The Dominion
  - `days = 900`
- Apply opinion modifier *"opinion_outraged"* towards Target "the dominion"
- Apply opinion modifier *"opinion_insult"* towards Target "the dominion"
- Trigger event [STH_dominion_story.370](https://www.stnewhorizons.org/ai/events/STH_dominion_story.370.md) after 10 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_dominion"* is set
  - Trigger event [STH_dominion_story.352](https://www.stnewhorizons.org/ai/events/STH_dominion_story.352.md) after 10 days
  - Apply opinion modifier *"opinion_outraged"* towards Target "cardassian union"

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x50)** if Canon Mode Activated:

### Triggers events

- [Cardassians demand independence](https://www.stnewhorizons.org/ai/events/STH_dominion_story.352.md) (`STH_dominion_story.352`)
- [For Cardassia!](https://www.stnewhorizons.org/ai/events/STH_dominion_story.370.md) (`STH_dominion_story.370`)

### Flags set

`cardassian_freedom_started`

## Option 2 of 2: Remain under the Dominion.

Button text key: `STH_dominion_story.350.b`

### Effects

- Set country flag *"cardassian_freedom_started_cooldown"* (10 years)

### Flags set

`cardassian_freedom_started_cooldown`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggers (2)

Events this event fires:

- [Cardassians demand independence](https://www.stnewhorizons.org/ai/events/STH_dominion_story.352.md) (`STH_dominion_story.352`) - from option 1
- [For Cardassia!](https://www.stnewhorizons.org/ai/events/STH_dominion_story.370.md) (`STH_dominion_story.370`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 16.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)
- depth 6: [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`)
- depth 7: [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.12.md) (`STH_tomed.12`)
- depth 8: [`STH_utility_events.100`](https://www.stnewhorizons.org/ai/events/STH_utility_events.100.md)
- depth 9: [`STH_dominion_story.323`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.323.md)
- depth 10: [A Sacrifice of Angels](https://www.stnewhorizons.org/ai/events/STH_dominion_story.308.md) (`STH_dominion_story.308`)
- depth 11: [A Sacrifice of Angels](https://www.stnewhorizons.org/ai/events/STH_dominion_story.309.md) (`STH_dominion_story.309`)
- depth 12: [Alpha Quadrant Expansion](https://www.stnewhorizons.org/ai/events/STH_dominion_story.360.md) (`STH_dominion_story.360`)
- depth 13: [The Dogs of War](https://www.stnewhorizons.org/ai/events/STH_dominion_story.361.md) (`STH_dominion_story.361`)
- depth 14: [The Dogs of War](https://www.stnewhorizons.org/ai/events/STH_dominion_story.365.md) (`STH_dominion_story.365`)
- depth 15: [For Cardassia!](https://www.stnewhorizons.org/ai/events/STH_dominion_story.370.md) (`STH_dominion_story.370`)
- depth 16: [Freedom for Cardassia](https://www.stnewhorizons.org/ai/events/STH_dominion_story.350.md) (`STH_dominion_story.350`) <- **this event**

## Flags set by this event

`cardassia_jealous`, `cardassian_freedom_started`, `cardassian_freedom_started_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
