# \[pre_ftl_planet.GetName\] Descends Into Nuclear War

- **Type:** Event
- **ID:** `observation.1402`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1402](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1402)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** \[pre_ftl_planet.GetName\] Descends Into Nuclear War (text key `observation.1402.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_nuclear_explosion` ([image](https://www.stnewhorizons.org/pictures/nuclear_explosion.webp))
- **Source file:** `observation_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

A massive war was recently triggered between several of the largest nation states on \[pre_ftl_planet.GetName\].

While our researchers were observing safely from orbit, the conflict rapidly escalated into a global nuclear exchange.

The \[pre_ftl_planet.GetPlanetHabitat\]'s entire population appears to have perished in the nuclear fire, and the environment has taken significant damage.

**Condition** (this text is used if):

- Is a regular empire
- **Target "pre ftl country":**
  - Is Regular Pre Ftl: **yes**

## Description variant 2 of 4

A massive war was recently triggered between several of the consciousnesses on \[pre_ftl_planet.GetName\].

While our researchers were observing safely from orbit, the conflict rapidly escalated into a global nuclear exchange.

The \[pre_ftl_planet.GetPlanetHabitat\]'s entire population appears to have perished in the nuclear fire, and the environment has taken significant damage.

**Condition** (this text is used if):

- Is a regular empire
- **Target "pre ftl country":**
  - Is Hive Mind Pre Ftl: **yes**

## Description variant 3 of 4

A massive war was recently triggered between several of the largest nation states on \[pre_ftl_planet.GetName\].

While our \[root.GetIndividualNamePlural\] were observing safely from orbit, the conflict rapidly escalated into a global nuclear exchange.

The \[pre_ftl_planet.GetPlanetHabitat\]'s entire population appears to have perished in the nuclear fire, and the environment has taken significant damage.

**Condition** (this text is used if):

- Is not a regular empire
- **Target "pre ftl country":**
  - Is Regular Pre Ftl: **yes**

## Description variant 4 of 4

A massive war was recently triggered between several of the consciousnesses on \[pre_ftl_planet.GetName\].

While our \[root.GetIndividualNamePlural\] were observing safely from orbit, the conflict rapidly escalated into a global nuclear exchange.

The \[pre_ftl_planet.GetPlanetHabitat\]'s entire population appears to have perished in the nuclear fire, and the environment has taken significant damage.

**Condition** (this text is used if):

- Is not a regular empire
- **Target "pre ftl country":**
  - Is Hive Mind Pre Ftl: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "pre ftl planet":**
  - Nuke Pre Ftls Effect: **yes**

## Options (1)

1. A tragic lesson.

## Option 1 of 1: A tragic lesson.

Button text key: `observation.1402.a`

### Effects

- **Target "pre ftl planet":**
  - **Observation Outpost:**
    - Dismantle: **yes**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
