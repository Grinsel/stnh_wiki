# V'Ger Destroyed

- **Type:** Event
- **ID:** `STH_federation_story.3004`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.3004](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.3004)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** V'Ger Destroyed (text key `STH_federation_story.3004.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The hostile probe, which identified itself as 'V'Ger' has been defeated after a lengthy battle with our forces ending its threat against us. A demonstration that our forces will put their lives on the line to defend our worlds.

Our scientists will now go through the wreckage to see if they can salvage anything from the remains of the ship.

**Condition** (this text is used if):

- Country flag *"vger_becomes_hostile"* is set

## Description variant 2 of 2

Our fleet has successfully ended the threat of the mysterious ship threatening our homeworld. The only information they could extract from the vessel is that it identified itself as V'Ger, but we could find no evidence of who sent the ship or what its true intent was.

Our scientist will now examine the wreckage for any further information about this strange ship.

**Condition** (this text is used if):

- **Not:** Country flag *"vger_becomes_hostile"* is set

## Trigger Conditions

The event can only fire if:

- The source exists
- Target "united federation of planets" exists OR Target "confederacy of earth" exists
- Country flag *"united_federation_of_planets"* is set OR Country flag *"confederacy_of_earth"* is set
- Country flag *"united_federation_of_planets"* is set
- **FromFromFrom:**
  - Ship flag *"vger_probe_ship"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"vger_probe_crisis_resolved_forcefully"*

## Options (2)

1. We stand victorious.
2. An unfortunate outcome.

## Option 1 of 2: We stand victorious.

Button text key: `STH_federation_story.3004.a`

### Shows if

The option is only shown if:

- Country flag *"vger_becomes_hostile"* is set

### Effects

- Add Relic: Voyager 6 Relic

## Option 2 of 2: An unfortunate outcome.

Button text key: `STH_federation_story.3004.b`

### Shows if

The option is only shown if:

- **Not:** Country flag *"vger_becomes_hostile"* is set

### Effects

- Add Relic: Voyager 6 Relic

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ship_destroyed_perp`

## Flags set by this event

`vger_probe_crisis_resolved_forcefully`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
