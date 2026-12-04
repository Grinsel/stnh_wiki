# Cold Reception

- **Type:** Event
- **ID:** `preftl_operation.1007`
- **Listed in:** [Events > preftl_operation](https://www.stnewhorizons.org/ai/events/groups/preftl-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl_operation&selectedEvent=preftl_operation.1007](https://www.stnewhorizons.org/events.html?namespace=preftl_operation&selectedEvent=preftl_operation.1007)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl_operation` (faction: generic, category: misc, 25 events)
- **Title:** Cold Reception (text key `preftl_operation.1007.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from.target.capital_scope`
- **Picture:** `GFX_evt_hostile_infiltration` ([image](https://www.stnewhorizons.org/pictures/hostile_infiltration.webp))
- **Source file:** `first_contact_dlc_operations_events.txt`

## Description

After infiltrating the \[infiltrated_country_species.GetAdj\] political leadership, our operatives have laid the ground for the arrival of a formal first contact unit. There will be no ceremony to mark the arrival of our diplomatic envoy. However, we have entered an agreement with the world leaders of \[infiltrated_country_planet.GetName\]. Their \[infiltrated_country_planet.GetPlanetHabitat\] will be annexed into the \[root.GetName\].

## Trigger Conditions

The event can only fire if:

- The source -> Target exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source -> Target:**
  - Infiltrate Government Annexation Effect: **yes**

## Options (1)

1. OK

## Option 1 of 1: OK

Button text key: `OK`

**Tooltip:** *\[infiltrated_country_planet.GetName\] and its population join the \[root.GetName\].* (key `preftl_operation.1005.tt`)

## After Effects

Executed after the player has picked an option (whichever it is):

- **If the following is true:**
  - The source -> Target exists
- **Then do:**
  - **The source -> Target:**
    - Destroy country: yes

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
