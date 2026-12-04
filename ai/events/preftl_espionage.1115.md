# \[prelude_to_war_planet.GetName\]: War Erupts

- **Type:** Event
- **ID:** `preftl_espionage.1115`
- **Listed in:** [Events > preftl_espionage](https://www.stnewhorizons.org/ai/events/groups/preftl-espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1115](https://www.stnewhorizons.org/events.html?namespace=preftl_espionage&selectedEvent=preftl_espionage.1115)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl_espionage` (faction: generic, category: misc, 21 events)
- **Title:** \[prelude_to_war_planet.GetName\]: War Erupts (text key `observation.3132.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:prelude_to_war_planet`
- **Picture:** `GFX_evt_nuclear_explosion` ([image](https://www.stnewhorizons.org/pictures/nuclear_explosion.webp))
- **Source file:** `first_contact_dlc_espionage_events.txt`

## Description

Despite the efforts of our infiltration cells, the deteriorating diplomatic situation between the nation states on \[prelude_to_war_planet.GetName\] has erupted into full-scale war! After a brief period of conventional warfare, all of the combatants made full use of their nuclear arsenals.

The vast majority of life has been cleansed from the \[prelude_to_war_planet.GetPlanetMoon\]'s surface, which has been reduced into a radioactive wasteland. Thousands of our covert infiltrators were lost along with the rest of the population. With the operation having ended in failure, our orbiting Observation Post has been dismantled and the staff evacuated.

## Trigger Conditions

The event can only fire if:

- Target "prelude to war country" exists
- **Target "prelude to war planet":**
  - Has Observation Outpost: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "prelude to war planet":**
  - Nuke Primitives Effect: **yes**

## Options (1)

1. This is a disaster.

## Option 1 of 1: This is a disaster.

Button text key: `observation.3132.a`

### Effects

- **Target "prelude to war planet":**
  - **Observation Outpost:**
    - Dismantle: **yes**
- **Target "prelude to war country":**
  - Remove country flag *"ongoing_preftl_espionage_chain"*

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
