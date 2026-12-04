# Stardust City Rag

- **Type:** Event
- **ID:** `STH_synthetics.14`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.14](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.14)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** Stardust City Rag (text key `STH_synthetics.14.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_androids` ([image](https://www.stnewhorizons.org/pictures/androids.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description

Our scans have found \[admonition_scientist_exile_2.GetName\], but this will not be as easy as hoped. It appears that the scientist has been captured by a gang of Orion slavers, operating undercover in one of the seedier districts. The crew have managed to obtain an audience with the slaver leader, but they have threatened to kill their prisoner should we involve the authorities. The crew must work on a rescue mission in order to retrieve the location of Dahj's missing sister and some answers to this ongoing mystery.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"romulan_star_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **For any owned planet where:**
    - **The planet:**
      - Has Carrier Flag: La Sirena Scientist 1 Destination
- **Then do:**
  - **Random Galaxy Planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: La Sirena Scientist 1 Destination
    - Remember this as target *"freecloud_loc"*
- **Otherwise, if:**
  - **For any owned planet where:**
    - **The planet:**
      - Has Carrier Flag: La Sirena Scientist 1 Checked 1
- **Then do:**
  - **Pick a random owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: La Sirena Scientist 1 Checked 1
    - Remember this as target *"freecloud_loc"*
- **Otherwise, if:**
  - **For any owned planet where:**
    - **The planet:**
      - Has Carrier Flag: La Sirena Scientist 1 Checked 2
- **Then do:**
  - **Pick a random owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: La Sirena Scientist 1 Checked 2
    - Remember this as target *"freecloud_loc"*
- **Otherwise, if:**
  - **For any owned planet where:**
    - **The planet:**
      - Has Carrier Flag: La Sirena Scientist 1 Checked 3
- **Then do:**
  - **Pick a random owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: La Sirena Scientist 1 Checked 3
    - Remember this as target *"freecloud_loc"*
- **Otherwise, if:**
  - **For any owned planet where:**
    - **None of these:**
      - **The planet:**
        - Has Carrier Flag: La Sirena Scientist 1 Checked 1
      - **The planet:**
        - Has Carrier Flag: La Sirena Scientist 1 Checked 2
      - **The planet:**
        - Has Carrier Flag: La Sirena Scientist 1 Checked 3
- **Then do:**
  - **Random System Within Border:**
    - **Random System Planet Colony:**
      - **Where:**
        - Is not the capital
      - **Weights:**
        - `base = 1`
        - **Modifier:**
          - `factor = 10000`
          - **The planet:**
            - Has Carrier Flag: Planet Vergessen
        - **Modifier:**
          - `factor = 1000`
          - **The planet:**
            - Has Carrier Flag: Planet Freecloud
        - **Modifier:**
          - `factor = 100`
          - **The planet:**
            - Has Carrier Flag: Planet Freecloud
        - **Modifier:**
          - `factor = 10`
          - **The planet:**
            - Has Carrier Flag: Planet Vashti
      - Remember this globally as target *"freecloud_loc"*

## Options (1)

1. Plan the rescue.

## Option 1 of 1: Plan the rescue.

Button text key: `STH_synthetics.14.a`

### Effects

- **If the following is true:**
  - Has Special Project: Potential Location for Missing Scientist
- **Then do:**
  - **Abort Special Project:**
    - Type: Potential Location for Missing Scientist
- **If the following is true:**
  - Has Special Project: Potential Location for Missing Scientist
- **Then do:**
  - **Abort Special Project:**
    - Type: Potential Location for Missing Scientist
- **Enable special project:**
  - Name: Recruit Synthetics Expert
  - Location: Event Target:Freecloud Loc
  - Owner: Root

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
