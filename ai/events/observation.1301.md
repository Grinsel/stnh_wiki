# \[pre_ftl_planet.GetName\]: Ethic Changes

- **Type:** Event
- **ID:** `observation.1301`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1301](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1301)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** \[pre_ftl_planet.GetName\]: Ethic Changes (text key `observation.1301.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_failed_observation` ([image](https://www.stnewhorizons.org/pictures/failed_observation.webp))
- **Source file:** `observation_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

We have noticed a marked change in the ways of the \[GetPreFTLLower\] \[pre_ftl_country.GetSpeciesNamePlural\] on \[pre_ftl_planet.GetName\]. Their society has turned inwards and they are now far less accepting of strangers.

Our aggressive observation flights and abductions all across their \[pre_ftl_planet.GetPlanetHabitat\] appears to have played some role in this, making the \[pre_ftl_country.GetSpeciesNamePlural\] more wary of the unknown.

## Description variant 2 of 4

We have noticed a marked change in the ways of the \[GetPreFTLLower\] \[pre_ftl_country.GetSpeciesNamePlural\] on \[pre_ftl_planet.GetName\]. Their society has turned outwards and they are now far more accepting of strangers.

Our observation flights all across their \[pre_ftl_planet.GetPlanetHabitat\] appears to have played some role in this, making the \[pre_ftl_country.GetSpeciesNamePlural\] eager to learn more about the unknown.

## Description variant 3 of 4

Several of our abduction teams stationed on the Observation Post above \[pre_ftl_planet.GetName\] have apparently been using the thrusters of their shuttles to burn large circles and complex patterns into crop fields belonging to the \[GetPreFTLLower\] \[pre_ftl_country.GetSpeciesNamePlural\] that are indigenous to the \[pre_ftl_planet.GetPlanetHabitat\].

The shuttle crews have been severely reprimanded for this prank, but the crop circles appear to have taken on some sort of spiritual significance for the natives. A new religion has formed based on these patterns, and it is gaining popularity among the \[pre_ftl_country.GetSpeciesNamePlural\] at an alarming rate.

## Description variant 4 of 4

Several of our abduction teams stationed on the Observation Post above \[pre_ftl_planet.GetName\] have apparently been using the thrusters of their shuttles to burn large circles and complex patterns into crop fields belonging to the \[GetPreFTLLower\] \[pre_ftl_country.GetSpeciesNamePlural\] that are indigenous to the \[pre_ftl_planet.GetPlanetHabitat\].

The shuttle crews have been severely reprimanded for this prank, but the natives appear to be convinced that the crop circles have some mathematical meaning. A new scientific movement has developed to study the patterns, and it is gaining popularity among the \[pre_ftl_country.GetSpeciesNamePlural\] at an alarming rate.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"observation_post_owner"*

## Options (1)

1. Interesting.

## Option 1 of 1: Interesting.

Button text key: `INTERESTING`

### Effects

- ***Behind the scenes:***
  - Trigger event [observation.13011](https://www.stnewhorizons.org/ai/events/observation.13011.md) after 1 days

### Triggers events

- [`observation.13011`](https://www.stnewhorizons.org/ai/events/observation.13011.md)

## After Effects

Executed after the player has picked an option (whichever it is):

- **Observation Breach Effect:**
  - RESOLUTION: Non-Interference Act

## Triggered By (1)

Events that fire this event:

- [`observation.1300`](https://www.stnewhorizons.org/ai/events/observation.1300.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`observation.13011`](https://www.stnewhorizons.org/ai/events/observation.13011.md) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`observation.1300`](https://www.stnewhorizons.org/ai/events/observation.1300.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.1300`](https://www.stnewhorizons.org/ai/events/observation.1300.md)
- depth 1: [\[pre_ftl_planet.GetName\]: Ethic Changes](https://www.stnewhorizons.org/ai/events/observation.1301.md) (`observation.1301`) <- **this event**
- depth 2: [`observation.13011`](https://www.stnewhorizons.org/ai/events/observation.13011.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
