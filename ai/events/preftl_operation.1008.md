# \[From.GetName\] Failure

- **Type:** Event
- **ID:** `preftl_operation.1008`
- **Listed in:** [Events > preftl_operation](https://www.stnewhorizons.org/ai/events/groups/preftl-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl_operation&selectedEvent=preftl_operation.1008](https://www.stnewhorizons.org/events.html?namespace=preftl_operation&selectedEvent=preftl_operation.1008)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl_operation` (faction: generic, category: misc, 25 events)
- **Title:** \[From.GetName\] Failure (text key `preftl_operation.1008.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from.target.capital_scope`
- **Picture:** `GFX_evt_infiltration_failure` ([image](https://www.stnewhorizons.org/pictures/infiltration_failure.webp))
- **Source file:** `first_contact_dlc_operations_events.txt`

## Description

Our infiltration of the \[infiltrated_country_species.GetAdj\] political leadership was not as complete as we had been led to believe. After initially failing to infiltrate their major nations, we attempted a coup within a minor power. Yet even there, the people didn't want us.

We have extracted all our surviving operatives from \[infiltrated_country_planet.GetName\]. The inhabitants are sure to be on alert for years to come.

## Trigger Conditions

The event can only fire if:

- The source -> Target exists

## Options (1)

1. Curses!

## Option 1 of 1: Curses!

Button text key: `CURSES`

**Tooltip:** *We will be unable to launch any new \[From.GetName\] missions for 5 years.* (key `preftl_operation.failed_annaxation.tt`)

### Effects

- Set country flag *"failed_infiltration"* (1800 days)
- **The source:**
  - **Target:**
    - **If the following is true:**
      - Has Awareness: fewer than 100
    - **Then do:**
      - +40 Add Awareness
    - **If the following is true:**
      - Has Awareness: at least 60
    - **Then do:**
      - Apply opinion modifier *"attempted_infiltration"* towards The root scope
  - ***Behind the scenes:***
    - Evaluate Pre Ftl Espionage Violation Effect: **yes**
  - Destroy Espionage Operation: This

### Flags set

`failed_infiltration`

## Flags set by this event

`failed_infiltration`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
