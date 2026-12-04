# Intelligence Oversight Committee

- **Type:** Event
- **ID:** `STH_espionage_mechanic.52`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.52](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.52)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage_mechanic` (faction: generic, category: misc, 61 events)
- **Title:** Intelligence Oversight Committee (text key `STH_espionage_mechanic.52.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_talShiar` ([image](https://www.stnewhorizons.org/pictures/talShiar.webp))
- **Source file:** `STH_espionage_mechanic.txt`

## Description

The planet \[talshiar_unrest_planet.GetName\] has been identified as a world of unrest and discontent and a weakness that we cannot allow to continue. A Tal Shiar Operative should be selected and sent to the planet to root out the cause of the unrest and quell any problems.

The Committee believe that an army specialist would have the best chance of success given their expertise in ground based missions. An admiral may get the job done, however they may not be best placed for this mission.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - Is a colony
    - Is Controlled By: Root
    - Is not occupied
    - Planet Stability: fewer than 50
  - Remember this as target *"talshiar_unrest_planet"*
  - **The planet:**
    - Set planet flag *"talshiar_unrest_planet"* (90 days)

## Options (2)

1. Send in an Agent.
2. The risk is too great.

## Option 1 of 2: Send in an Agent.

Button text key: `STH_espionage_mechanic.52.a`

### Effects

- ***Behind the scenes:***
  - **Enable special project:**
    - Name: Tal Shiar Infiltration underway
    - Location: Event Target:Talshiar Unrest Planet
    - Owner: Root
  - **Enable special project:**
    - Name: Tal Shiar Infiltration underway
    - Location: Event Target:Talshiar Unrest Planet
    - Owner: Root
  - **Enable special project:**
    - Name: Tal Shiar Infiltration underway
    - Location: Event Target:Talshiar Unrest Planet
    - Owner: Root
  - **Pick a random owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Talshiar Unrest Planet
    - **The planet:**
      - Set Carrier Flag: Talshiar Unrest Planet Agent Sent

## Option 2 of 2: The risk is too great.

Button text key: `STH_espionage_mechanic.52.b`

### Shows if

The option is only shown if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Influence
    - Value: at least 50

### Effects

- **The owner:**
  - Small Fixed Influence Cost: **yes**
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Talshiar Unrest Planet
  - **The planet:**
    - Remove planet flag *"talshiar_unrest_planet"*

## Triggered By (1)

Events that fire this event:

- [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.50.md) (`STH_espionage_mechanic.50`) - via option 1 "Review potential targets."

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_operation.1902.md) (`STH_operation.1902`)
- depth 1: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.10.md) (`STH_espionage_mechanic.10`)
- depth 2: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.9.md) (`STH_espionage_mechanic.9`)
- depth 3: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.2.md) (`STH_espionage_mechanic.2`)
- depth 4: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.50.md) (`STH_espionage_mechanic.50`)
- depth 5: [Intelligence Oversight Committee](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.52.md) (`STH_espionage_mechanic.52`) <- **this event**

## Flags set by this event

`talshiar_unrest_planet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
