# \[pre_ftl_planet.GetName\] Descends Into Nuclear War

- **Type:** Event
- **ID:** `observation.207`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.207](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.207)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** \[pre_ftl_planet.GetName\] Descends Into Nuclear War (text key `observation.207.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_nuclear_explosion` ([image](https://www.stnewhorizons.org/pictures/nuclear_explosion.webp))
- **Source file:** `observation_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

Several of the nation states on \[pre_ftl_planet.GetName\] have banded together against the one that shot down our shuttle, after the latter refused to share the technologies they recovered from the crash site.

Following a brief conventional war, both sides obliterated each other in a massive exchange of nuclear missiles that ruined most of the \[pre_ftl_planet.GetPlanetHabitat\].

The \[pre_ftl_planet.GetPlanetHabitat\] has suffered extensive damage, with the destruction of every major city and more than 90% of the population. Scattered survivors have emerged from the rubble, but our researchers predict that the \[pre_ftl_planet.GetPlanetHabitat\]'s civilization will be regressing to a far less developed state. Our captured scientists are counted among the billions of dead.

**Condition** (this text is used if):

- Is a regular empire
- **Target "pre ftl country":**
  - Is Regular Pre Ftl: **yes**

## Description variant 2 of 4

In an unprecedented turn of events, several of the consciousnesses on \[pre_ftl_planet.GetName\] have amalgamated in opposition to the one that shot down our shuttle, after the latter refused to share the technologies they recovered from the crash site.

Following a brief conventional war, both sides obliterated each other in a massive exchange of nuclear missiles that ruined most of the \[pre_ftl_planet.GetPlanetHabitat\].

The \[pre_ftl_planet.GetPlanetHabitat\] has suffered extensive damage, with the destruction of every major city and more than 90% of the population. Scattered survivors have emerged from the rubble, but our researchers predict that the \[pre_ftl_planet.GetPlanetHabitat\]'s civilization will be regressing to a far less developed state. Our captured scientists are counted among the billions of dead.

**Condition** (this text is used if):

- Is a regular empire
- **Target "pre ftl country":**
  - Is Hive Mind Pre Ftl: **yes**

## Description variant 3 of 4

Several of the nation states on \[pre_ftl_planet.GetName\] have banded together against the one that shot down our shuttle, after the latter refused to share the technologies they recovered from the crash site.

Following a brief conventional war, both sides obliterated each other in a massive exchange of nuclear missiles that ruined most of the \[pre_ftl_planet.GetPlanetHabitat\].

The \[pre_ftl_planet.GetPlanetHabitat\] has suffered extensive damage, with the destruction of every major city and more than 90% of the population. Scattered survivors have emerged from the rubble, but we predict the \[pre_ftl_planet.GetPlanetHabitat\]'s civilization will regress to a far less developed state. Our captured \[root.GetIndividualNamePlural\] are counted among the billions of dead.

**Condition** (this text is used if):

- Is not a regular empire
- **Target "pre ftl country":**
  - Is Regular Pre Ftl: **yes**

## Description variant 4 of 4

In an unprecedented turn of events, several of the consciousnesses on \[pre_ftl_planet.GetName\] have amalgamated in opposition to the one that shot down our shuttle, after the latter refused to share the technologies they recovered from the crash site.

Following a brief conventional war, both sides obliterated each other in a massive exchange of nuclear missiles that ruined most of the \[pre_ftl_planet.GetPlanetHabitat\].

The \[pre_ftl_planet.GetPlanetHabitat\] has suffered extensive damage, with the destruction of every major city and more than 90% of the population. Scattered survivors have emerged from the rubble, but we predict the \[pre_ftl_planet.GetPlanetHabitat\]'s civilization will regress to a far less developed state. Our captured \[root.GetIndividualNamePlural\] are counted among the billions of dead.

**Condition** (this text is used if):

- Is not a regular empire
- **Target "pre ftl country":**
  - Is Hive Mind Pre Ftl: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "pre ftl planet":**
  - Nuke Pre Ftls Stone Age Effect: **yes**
- **Target "pre ftl country":**
  - Set country flag *"new_stone_age"* (360 days)
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Technological Progression
    - Remove Situation Flag: Has Ongoing Observation Event Chain
- **Target "pre ftl planet.observation outpost":**
  - Set Event Locked: **no**

## Options (1)

1. If only our shuttle had made it out...

## Option 1 of 1: If only our shuttle had made it out...

Button text key: `observation.207.a`

**Tooltip:** *\[pre_ftl_country.GetName\]: Regresses to the \[pre_ftl_country.GetNewAge\].* (key `regress_to_age_tt`)

## Flags set by this event

`new_stone_age`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
