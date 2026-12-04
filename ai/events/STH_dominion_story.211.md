# The Dominion behind the attacks

- **Type:** Event
- **ID:** `STH_dominion_story.211`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.211](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.211)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** The Dominion behind the attacks (text key `STH_dominion_story.211.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_bajoranWormhole_2` ([image](https://www.stnewhorizons.org/pictures/bajoranWormhole2.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

After analysing the sensor logs and first hand accounts from those involved we have identified the attackers as the Dominion, a powerful interstellar state in the Gamma Quadrant. Technologically advanced and hostile the attacks were clearly meant as a threat to our ongoing exploration and advancement beyond the terminus of the Bajoran Wormhole.

**Condition** (this text is used if):

- Country flag *"dom_contact_exists"* is set

## Description variant 2 of 2

After analysing the sensor logs and first hand accounts from those involved we have identified the attackers as an interstellar state known locally as the Dominion, reports and feedback from other friendlier species all state that the Dominion are a power to treat with caution. Their attacks are a warning that they will not tolerate further ventures close to their borders.

**Condition** (this text is used if):

- **Not:** Country flag *"dom_contact_exists"* is set

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"the_dominion"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"dominion_target_uncovered"*
- **If the following is true:**
  - Has Established Contact: Event Target:The Dominion
- **Then do:**
  - Set country flag *"dom_contact_exists"* (60 days)
- **Otherwise:**
  - Establish Communications: Event Target:The Dominion
- **Target "the dominion":**
  - Trigger event [STH_dominion_story.213](https://www.stnewhorizons.org/ai/events/STH_dominion_story.213.md) after 1 days

## Options (3)

1. Inform the Dominion these attacks will not be tolerated.
2. Make no further gestures towards the Dominion.
3. Promise to stay out of the Gamma Quadrant.

## Option 1 of 3: Inform the Dominion these attacks will not be tolerated.

Button text key: `STH_dominion_story.211.a`

### Effects

- Apply opinion modifier *"opinion_outraged"* towards Target "the dominion"
- **Add Casus Belli:**
  - Type: Cb Revenge
  - Who: Event Target:The Dominion
  - `days = 600`
- **Target "the dominion":**
  - Trigger event [STH_dominion_story.214](https://www.stnewhorizons.org/ai/events/STH_dominion_story.214.md) after 3 days
- **Target "romulan star empire":**
  - Trigger event [STH_dominion_story.230](https://www.stnewhorizons.org/ai/events/STH_dominion_story.230.md) after 3 days

### Triggers events

- [Angry response from Alpha Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.214.md) (`STH_dominion_story.214`)
- [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_dominion_story.230.md) (`STH_dominion_story.230`)

## Option 2 of 3: Make no further gestures towards the Dominion.

Button text key: `STH_dominion_story.211.b`

### Effects

- Apply opinion modifier *"opinion_insult"* towards Target "the dominion"
- **Target "the dominion":**
  - Trigger event [STH_dominion_story.215](https://www.stnewhorizons.org/ai/events/STH_dominion_story.215.md) after 3 days
- **Target "romulan star empire":**
  - Trigger event [STH_dominion_story.230](https://www.stnewhorizons.org/ai/events/STH_dominion_story.230.md) after 3 days

### Triggers events

- [Cautious response from Alpha Quadrant Race](https://www.stnewhorizons.org/ai/events/STH_dominion_story.215.md) (`STH_dominion_story.215`)
- [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_dominion_story.230.md) (`STH_dominion_story.230`)

## Option 3 of 3: Promise to stay out of the Gamma Quadrant.

Button text key: `STH_dominion_story.211.c`

### Effects

- Set country flag *"wormhole_truce_1"* (1800 days)
- **Target "the dominion":**
  - Trigger event [STH_dominion_story.216](https://www.stnewhorizons.org/ai/events/STH_dominion_story.216.md) after 3 days
- **Target "romulan star empire":**
  - Trigger event [STH_dominion_story.230](https://www.stnewhorizons.org/ai/events/STH_dominion_story.230.md) after 3 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Offer for a truce received](https://www.stnewhorizons.org/ai/events/STH_dominion_story.216.md) (`STH_dominion_story.216`)
- [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_dominion_story.230.md) (`STH_dominion_story.230`)

### Flags set

`wormhole_truce_1`

## Triggers (5)

Events this event fires:

- [Our attacks discovered](https://www.stnewhorizons.org/ai/events/STH_dominion_story.213.md) (`STH_dominion_story.213`) - from the event's own effects (not a specific option)
- [Angry response from Alpha Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.214.md) (`STH_dominion_story.214`) - from option 1
- [Cautious response from Alpha Quadrant Race](https://www.stnewhorizons.org/ai/events/STH_dominion_story.215.md) (`STH_dominion_story.215`) - from option 2
- [Offer for a truce received](https://www.stnewhorizons.org/ai/events/STH_dominion_story.216.md) (`STH_dominion_story.216`) - from option 3
- [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_dominion_story.230.md) (`STH_dominion_story.230`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 13.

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
- depth 10: [Passage through the wormhole granted](https://www.stnewhorizons.org/ai/events/STH_dominion_story.305.md) (`STH_dominion_story.305`)
- depth 11: [A Time to Stand](https://www.stnewhorizons.org/ai/events/STH_dominion_story.306.md) (`STH_dominion_story.306`)
- depth 12: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_dominion_story.230.md) (`STH_dominion_story.230`)
- depth 13: [The Dominion behind the attacks](https://www.stnewhorizons.org/ai/events/STH_dominion_story.211.md) (`STH_dominion_story.211`) <- **this event**

## Flags set by this event

`dom_contact_exists`, `dominion_target_uncovered`, `wormhole_truce_1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
