# Welcome Wagon

- **Type:** Event
- **ID:** `preftl_operation.1005`
- **Listed in:** [Events > preftl_operation](https://www.stnewhorizons.org/ai/events/groups/preftl-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl_operation&selectedEvent=preftl_operation.1005](https://www.stnewhorizons.org/events.html?namespace=preftl_operation&selectedEvent=preftl_operation.1005)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl_operation` (faction: generic, category: misc, 25 events)
- **Title:** Welcome Wagon (text key `preftl_operation.1005.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from.target.capital_scope`
- **Picture:** `GFX_evt_two_sided_deal` ([image](https://www.stnewhorizons.org/pictures/two_sided_deal.webp))
- **Source file:** `first_contact_dlc_operations_events.txt`

## Description

After achieving complete dominion over the \[infiltrated_country_species.GetAdj\] political leadership, our infiltration cells paved the way for the arrival of a formal first contact unit.

In a lavish ceremony held at the planetary capital, our diplomatic envoy graciously accepted a petition signed by every world leader on \[infiltrated_country_planet.GetName\]. The document calls for the immediate annexation of their \[infiltrated_country_planet.GetPlanetHabitat\] into the \[root.GetName\]. Jubilant citizens now crowd the streets, cheering their alien benefactors.

## Trigger Conditions

The event can only fire if:

- The source -> Target exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source -> Target:**
  - Infiltrate Government Annexation Effect: **yes**

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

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
