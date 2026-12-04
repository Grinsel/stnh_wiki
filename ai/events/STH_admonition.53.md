# The Borg Reclamation Project

- **Type:** Event
- **ID:** `STH_admonition.53`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.53](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.53)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** The Borg Reclamation Project (text key `STH_admonition.53.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgArtifact` ([image](https://www.stnewhorizons.org/pictures/borgArtifact.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

We now control The Borg Artifact. This megastructure contains all the risks of having a Borg ship parked on the doorstep, but presents a unique chance to study the Collective and syphon off the research stored within the vessels many data stores and within the minds of the hibernating drones. A vast cross species project called the Borg Reclamation Project has been set up to oversee this operation, but as long as the ship remains in Romulan hands, the Star Empire will always have the edge.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random system:**
  - **Where:**
    - Star flag *"romulan_terix"* is set
  - Set global flag *"borg_artifact_built"*
  - **Every Ship In System:**
    - **Where:**
      - Ship flag *"romulan_borg_artifact_ship"* is set
    - Destroy Ship: THIS
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Trigger event [STH_agency.101](https://www.stnewhorizons.org/ai/events/STH_agency.101.md) after 20 days (random delay up to 5 days)

## Options (1)

1. As it should be.

## Option 1 of 1: As it should be.

Button text key: `STH_admonition.53.a`

### Effects

- **Pick a random system:**
  - **Where:**
    - Star flag *"romulan_terix"* is set
  - **Create Ambient Object:**
    - Type: The Artifact
    - Location: Event Target:Romulan Borg Artifact Debris Field
  - **Last Created Ambient Object:**
    - Remember this globally as target *"the_borg_artifact_2"*
    - Set Ambient Object Flag: The Borg Artifact 2
  - **Every Ambient Object:**
    - **Where:**
      - Has Ambient Object Flag: Romulan Borg Artifact Debris Field
    - Destroy Ambient Object: THIS
  - **Create Ambient Object:**
    - Type: Sth Generic Debris
  - **Last Created Ambient Object:**
    - **Set Location:**
      - **Target:** event_target:romulan_borg_artifact_debris_field
      - +17 Distance
      - +0 Angle
    - Set Ambient Object Flag: Romulan Borg Artifact Debris Field Master
  - **Create Ambient Object:**
    - Type: Sth Generic Debris
  - **Last Created Ambient Object:**
    - **Set Location:**
      - **Target:** event_target:romulan_borg_artifact_debris_field
      - +17 Distance
      - +10 Angle
    - Set Ambient Object Flag: Borg Debris
  - **Create Ambient Object:**
    - Type: Sth Generic Debris
  - **Last Created Ambient Object:**
    - **Set Location:**
      - **Target:** event_target:romulan_borg_artifact_debris_field
      - +17 Distance
      - +50 Angle
    - Set Ambient Object Flag: Romulan Borg Artifact Debris Field Master
  - **Create Ambient Object:**
    - Type: Sth Generic Debris
  - **Last Created Ambient Object:**
    - **Set Location:**
      - **Target:** event_target:romulan_borg_artifact_debris_field
      - +17 Distance
      - +150 Angle
    - Set Ambient Object Flag: Borg Debris
  - **Create Ambient Object:**
    - Type: Sth Generic Debris
  - **Last Created Ambient Object:**
    - **Set Location:**
      - **Target:** event_target:romulan_borg_artifact_debris_field
      - +17 Distance
      - +100 Angle
    - Set Ambient Object Flag: Borg Debris
  - **Create Ambient Object:**
    - Type: Sth Generic Debris
  - **Last Created Ambient Object:**
    - **Set Location:**
      - **Target:** event_target:romulan_borg_artifact_debris_field
      - +17 Distance
      - +170 Angle
    - Set Ambient Object Flag: Borg Debris
  - **Create Ambient Object:**
    - Type: Sth Generic Debris
  - **Last Created Ambient Object:**
    - **Set Location:**
      - **Target:** event_target:romulan_borg_artifact_debris_field
      - +17 Distance
      - +210 Angle
    - Set Ambient Object Flag: Borg Debris
  - **Create Ambient Object:**
    - Type: Sth Generic Debris
  - **Last Created Ambient Object:**
    - **Set Location:**
      - **Target:** event_target:romulan_borg_artifact_debris_field
      - +17 Distance
      - +90 Angle
    - Set Ambient Object Flag: Borg Debris
  - **Create Ambient Object:**
    - Type: Sth Generic Debris
  - **Last Created Ambient Object:**
    - **Set Location:**
      - **Target:** event_target:romulan_borg_artifact_debris_field
      - +17 Distance
      - +270 Angle
    - Set Ambient Object Flag: Borg Debris
  - **Create Ambient Object:**
    - Type: Sth Generic Debris
  - **Last Created Ambient Object:**
    - **Set Location:**
      - **Target:** event_target:romulan_borg_artifact_debris_field
      - +17 Distance
      - +290 Angle
    - Set Ambient Object Flag: Borg Debris
  - **Create Ambient Object:**
    - Type: Sth Generic Debris
  - **Last Created Ambient Object:**
    - **Set Location:**
      - **Target:** event_target:romulan_borg_artifact_debris_field
      - +17 Distance
      - +300 Angle
    - Set Ambient Object Flag: Borg Debris
  - **Create Ambient Object:**
    - Type: Sth Generic Debris
  - **Last Created Ambient Object:**
    - **Set Location:**
      - **Target:** event_target:romulan_borg_artifact_debris_field
      - +17 Distance
      - +180 Angle
    - Set Ambient Object Flag: Borg Debris
- **The owner:**
  - Trigger event [STH_agency.101](https://www.stnewhorizons.org/ai/events/STH_agency.101.md) after 10 days (random delay up to 5 days)
- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Has communications with Target "romulan star empire"
      - **Not:** Is the same as Target "romulan star empire"
    - Trigger event [STH_admonition.54](https://www.stnewhorizons.org/ai/events/STH_admonition.54.md)

### Triggers events

- [Borg Cube claimed by Romulus](https://www.stnewhorizons.org/ai/events/STH_admonition.54.md) (`STH_admonition.54`)
- [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.101.md) (`STH_agency.101`)

### Flags set

`borg_debris`, `romulan_borg_artifact_debris_field_master`, `the_borg_artifact_2`

## Triggered By (1)

Events that fire this event:

- [We now control the Borg Artifact](https://www.stnewhorizons.org/ai/events/STH_admonition.52.md) (`STH_admonition.52`) - via option 1 "The Artifact is ours."

## Triggers (2)

Events this event fires:

- [Borg Cube claimed by Romulus](https://www.stnewhorizons.org/ai/events/STH_admonition.54.md) (`STH_admonition.54`) - from option 1
- [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_agency.101.md) (`STH_agency.101`) - from option 1

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [Borg Cube detected in the Terix System](https://www.stnewhorizons.org/ai/events/STH_admonition.50.md) (`STH_admonition.50`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube detected in the Terix System](https://www.stnewhorizons.org/ai/events/STH_admonition.50.md) (`STH_admonition.50`)
- depth 1: [Borg Cube found heavily damaged](https://www.stnewhorizons.org/ai/events/STH_admonition.51.md) (`STH_admonition.51`)
- depth 2: [We now control the Borg Artifact](https://www.stnewhorizons.org/ai/events/STH_admonition.52.md) (`STH_admonition.52`)
- depth 3: [The Borg Reclamation Project](https://www.stnewhorizons.org/ai/events/STH_admonition.53.md) (`STH_admonition.53`) <- **this event**

## Flags set by this event

`borg_artifact_built`, `borg_debris`, `romulan_borg_artifact_debris_field_master`, `the_borg_artifact_2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
